# Google Drive customer portal

This standalone Google Apps Script web app provides Google sign-in and private document upload/download. Customer files are stored in a staff-owned Drive folder, in a separate subfolder keyed by the verified Google account ID. The customer never receives a public Drive link or direct folder permission.

## Configure

1. Create a new folder in the business Google Drive for customer files. Keep its sharing access restricted; do not enable link sharing. Keep its parent folders restricted too.
2. Create an OAuth 2.0 Web application client in Google Cloud. Configure the OAuth consent screen and add the Apps Script host origins required for your deployment (`https://script.google.com` and `https://script.googleusercontent.com`). Use the client ID only; do not put a client secret in this repository.
3. Create a standalone Apps Script project and add `Code.gs`, `Portal.html`, and `appsscript.json` from this directory.
4. In Apps Script **Project Settings → Script properties**, add:
   - `GOOGLE_OAUTH_CLIENT_ID`: the OAuth Web client ID.
   - `PRIVATE_DRIVE_FOLDER_ID`: the ID of the restricted customer-files folder.
   - `ALLOWED_CUSTOMER_EMAILS`: comma-separated Google account emails approved for portal access.
   - `PORTAL_ENABLED`: leave unset or set to `false` until setup and security checks pass.
5. In **Project Settings**, enable the V8 runtime and use the manifest scopes from `appsscript.json`. Save the project, run `authorizeServices` once from the editor, and grant the requested Drive and external-request permissions as the business owner.
6. Deploy as a web app with **Execute as: Me**. Set access to **Anyone** so customers can reach the sign-in screen; server actions still require a verified, allowlisted Google account and a true `PORTAL_ENABLED` property.
7. For a controlled test, set `PORTAL_ENABLED` to `true`, allowlist two test accounts, and test with a third unapproved account. Place separate test files in the approved accounts' private subfolders, confirm each sees only its own files, and verify the unapproved account cannot access the portal.
8. After the security review and account-isolation test pass, set the production allowlist and keep `PORTAL_ENABLED` as `true`. Copy the deployment URL ending in `/exec` into `assets/js/portal-config.js` as `window.ADS_APPS_SCRIPT_URL` only when ready to publish the sign-in link.

## Data handling

- The app checks Google ID tokens server-side before each list, upload, or download operation. Tokens are held in page memory and are not written to local storage or Drive.
- Apps Script validates sign-in through Google's `tokeninfo` endpoint and briefly caches verified identity claims. Google's guidance recommends API client libraries for production-grade token verification; this Apps Script approach is intended for a low-volume portal and should be load/security reviewed before broader use.
- All server actions fail closed unless `PORTAL_ENABLED` is exactly `true`. Do not enable the portal or collect sensitive documents until the owner has reviewed the token-verification tradeoff and completed the account-isolation test.
- The configured Drive folder and its parents must be private. The app refuses to operate if it detects broader link/domain sharing.
- Only Google accounts listed in `ALLOWED_CUSTOMER_EMAILS` can access the portal. The verified email is stored in each restricted customer's Drive-folder description so staff can identify that folder.
- Only PDF, JPG/JPEG, and PNG files up to 8 MB are accepted; each account is limited to 10 uploads per day. The daily rate limit uses Apps Script cache and is a best-effort abuse limit, not a billing/quota guarantee.
- Files remain in Drive and are delivered through the authenticated app. Staff can manage them in the private Drive folder.
- This portal does not implement service-status tracking, malware scanning, or automatic retention/deletion. Establish a retention policy and review customer privacy terms before collecting real identity documents.
- Google Apps Script and Drive quotas apply. Monitor execution failures and Drive usage after launch.

The repository cannot deploy the web app or configure the business Google account. The portal remains unavailable until the OAuth client, Drive folder, Apps Script deployment, and static-site URL are set up and verified.