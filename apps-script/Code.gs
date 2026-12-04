const MAX_FILE_BYTES = 8 * 1024 * 1024;
const MAX_UPLOADS_PER_DAY = 10;
const ALLOWED_FILE_TYPES = {
  "application/pdf": ["pdf"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"]
};

function doGet() {
  return HtmlService.createHtmlOutputFromFile("Portal")
    .setTitle("Anjan Digital Services | Private Document Desk")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function getPublicConfig() {
  requirePortalEnabled_();
  return { clientId: requiredProperty_("GOOGLE_OAUTH_CLIENT_ID") };
}

function authorizeServices() {
  const folderName = getPrivateRoot_().getName();
  UrlFetchApp.fetch("https://oauth2.googleapis.com", { muteHttpExceptions: true });
  return "Authorised Drive access for " + folderName;
}

function authenticate(idToken) {
  const identity = verifyIdentity_(idToken);
  getPrivateRoot_();
  getCustomerFolder_(identity);
  return { name: identity.name || identity.email, email: identity.email };
}

function listDocuments(idToken) {
  const identity = verifyIdentity_(idToken);
  const folder = getCustomerFolder_(identity);
  const iterator = folder.getFiles();
  const files = [];

  while (iterator.hasNext() && files.length < 100) {
    const file = iterator.next();
    files.push({
      id: file.getId(),
      name: file.getName(),
      size: file.getSize(),
      updated: file.getLastUpdated().toISOString(),
      mimeType: file.getMimeType()
    });
  }

  files.sort((left, right) => right.updated.localeCompare(left.updated));
  return files;
}

function uploadDocument(idToken, originalName, mimeType, base64Data) {
  const identity = verifyIdentity_(idToken);
  const safeName = sanitizeFileName_(originalName);
  const extension = safeName.includes(".") ? safeName.split(".").pop().toLowerCase() : "";
  const allowedExtensions = ALLOWED_FILE_TYPES[mimeType];

  if (!allowedExtensions || !allowedExtensions.includes(extension)) {
    throw new Error("Choose a PDF, JPG, JPEG, or PNG file.");
  }

  if (typeof base64Data !== "string" || base64Data.length > Math.ceil(MAX_FILE_BYTES * 4 / 3) + 8) {
    throw new Error("Files must be 8 MB or smaller.");
  }

  let bytes;
  try {
    bytes = Utilities.base64Decode(base64Data);
  } catch (error) {
    throw new Error("The selected file could not be read.");
  }

  if (!bytes.length || bytes.length > MAX_FILE_BYTES) {
    throw new Error("Files must be between 1 byte and 8 MB.");
  }

  if (!fileSignatureMatches_(bytes, mimeType)) {
    throw new Error("The file contents do not match the selected file type.");
  }

  const folder = getCustomerFolder_(identity);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    enforceUploadLimit_(identity);
    const blob = Utilities.newBlob(bytes, mimeType, safeName);
    const file = folder.createFile(blob);
    recordUpload_(identity);
    return { id: file.getId(), name: file.getName(), size: file.getSize() };
  } finally {
    lock.releaseLock();
  }
}

function downloadDocument(idToken, fileId) {
  const identity = verifyIdentity_(idToken);
  const folder = getCustomerFolder_(identity);
  const file = getCustomerFile_(folder, fileId);

  if (file.getSize() > MAX_FILE_BYTES) {
    throw new Error("This file is too large to download in the portal. Contact the service desk for help.");
  }

  return {
    name: file.getName(),
    mimeType: file.getMimeType(),
    base64Data: Utilities.base64Encode(file.getBlob().getBytes())
  };
}

function verifyIdentity_(idToken) {
  requirePortalEnabled_();

  if (typeof idToken !== "string" || idToken.length < 100 || idToken.length > 5000) {
    throw new Error("Sign in with Google to continue.");
  }

  const cache = CacheService.getScriptCache();
  const cacheKey = "verified:" + hashIdentity_(idToken);
  const cachedIdentity = cache.get(cacheKey);
  if (cachedIdentity) return requireAllowedCustomer_(JSON.parse(cachedIdentity));

  const clientId = requiredProperty_("GOOGLE_OAUTH_CLIENT_ID");
  const response = UrlFetchApp.fetch(
    "https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(idToken),
    { muteHttpExceptions: true }
  );

  if (response.getResponseCode() !== 200) {
    throw new Error("Your Google sign-in has expired. Sign in again to continue.");
  }

  const token = JSON.parse(response.getContentText());
  const expiresAt = Number(token.exp) * 1000;
  const emailIsVerified = token.email_verified === true || token.email_verified === "true";

  if (token.aud !== clientId || !token.sub || !token.email || !emailIsVerified || expiresAt <= Date.now()) {
    throw new Error("Google could not verify this account. Sign in again to continue.");
  }

  if (token.iss !== "accounts.google.com" && token.iss !== "https://accounts.google.com") {
    throw new Error("Google could not verify this account. Sign in again to continue.");
  }

  const identity = { sub: token.sub, email: token.email, name: token.name || "" };
  const cacheSeconds = Math.max(1, Math.min(21600, Math.floor((expiresAt - Date.now()) / 1000)));
  cache.put(cacheKey, JSON.stringify(identity), cacheSeconds);
  return requireAllowedCustomer_(identity);
}

function getPrivateRoot_() {
  const folderId = requiredProperty_("PRIVATE_DRIVE_FOLDER_ID");
  const root = DriveApp.getFolderById(folderId);
  let current = root;
  let depth = 0;

  while (current && depth < 20) {
    if (current.getSharingAccess() !== DriveApp.Access.PRIVATE) {
      throw new Error("The configured Drive folder or one of its parent folders is not private.");
    }

    const parents = current.getParents();
    current = parents.hasNext() ? parents.next() : null;
    depth += 1;
  }

  if (current) {
    throw new Error("The configured Drive folder has an unsupported parent structure.");
  }

  return root;
}

function getCustomerFolder_(identity) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const root = getPrivateRoot_();
    const customerFolderName = "customer-" + hashIdentity_(identity.sub);
    const folders = root.getFoldersByName(customerFolderName);
    const folder = folders.hasNext() ? folders.next() : root.createFolder(customerFolderName);

    if (folder.getSharingAccess() !== DriveApp.Access.PRIVATE) {
      throw new Error("The customer document folder is not private.");
    }

    const description = "Google account: " + identity.email;
    if (folder.getDescription() !== description) folder.setDescription(description);

    return folder;
  } finally {
    lock.releaseLock();
  }
}

function getCustomerFile_(folder, fileId) {
  if (typeof fileId !== "string" || fileId.length > 200) {
    throw new Error("This file is not available in your account.");
  }

  let file;
  try {
    file = DriveApp.getFileById(fileId);
  } catch (error) {
    throw new Error("This file is not available in your account.");
  }

  const parents = file.getParents();
  while (parents.hasNext()) {
    if (parents.next().getId() === folder.getId()) return file;
  }

  throw new Error("This file is not available in your account.");
}

function enforceUploadLimit_(identity) {
  const cache = CacheService.getScriptCache();
  const day = Utilities.formatDate(new Date(), "Etc/UTC", "yyyyMMdd");
  const key = "uploads:" + hashIdentity_(identity.sub) + ":" + day;
  const count = Number(cache.get(key) || 0);

  if (count >= MAX_UPLOADS_PER_DAY) {
    throw new Error("You have reached today's upload limit. Please try again tomorrow.");
  }
}

function recordUpload_(identity) {
  const cache = CacheService.getScriptCache();
  const day = Utilities.formatDate(new Date(), "Etc/UTC", "yyyyMMdd");
  const key = "uploads:" + hashIdentity_(identity.sub) + ":" + day;
  const count = Number(cache.get(key) || 0);
  cache.put(key, String(count + 1), 21600);
}

function sanitizeFileName_(name) {
  if (typeof name !== "string") throw new Error("Choose a file to upload.");

  const safeName = name
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);

  if (!safeName || safeName === "." || safeName === "..") {
    throw new Error("Choose a file with a valid name.");
  }

  return safeName;
}

function fileSignatureMatches_(bytes, mimeType) {
  if (mimeType === "application/pdf") {
    return bytes.length >= 5 && bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70 && bytes[4] === 45;
  }

  if (mimeType === "image/jpeg") {
    return bytes.length >= 3 && (bytes[0] & 255) === 255 && (bytes[1] & 255) === 216 && (bytes[2] & 255) === 255;
  }

  if (mimeType === "image/png") {
    const signature = [137, 80, 78, 71, 13, 10, 26, 10];
    return bytes.length >= signature.length && signature.every((value, index) => (bytes[index] & 255) === value);
  }

  return false;
}

function hashIdentity_(subject) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, subject);
  return Utilities.base64EncodeWebSafe(digest).replace(/=+$/g, "");
}

function requireAllowedCustomer_(identity) {
  const allowedEmails = requiredProperty_("ALLOWED_CUSTOMER_EMAILS")
    .split(/[;,\n]/)
    .map(email => email.trim().toLowerCase())
    .filter(Boolean);

  if (!allowedEmails.includes(identity.email.toLowerCase())) {
    throw new Error("This Google account is not registered for the customer portal. Contact the service desk.");
  }

  return identity;
}

function requiredProperty_(key) {
  const value = PropertiesService.getScriptProperties().getProperty(key);
  if (!value) throw new Error("The portal administrator has not completed setup.");
  return value.trim();
}

function requirePortalEnabled_() {
  const enabled = PropertiesService.getScriptProperties().getProperty("PORTAL_ENABLED");
  if (enabled !== "true") throw new Error("The customer portal is not enabled yet.");
}