document.addEventListener("DOMContentLoaded", () => {
    const launchButton = document.getElementById("portalLaunch");
    const status = document.getElementById("portalLaunchStatus");
    const configuredUrl = window.ADS_APPS_SCRIPT_URL;

    if (!launchButton || !status || !configuredUrl) return;

    let portalUrl;
    try {
        portalUrl = new URL(configuredUrl);
    } catch {
        status.textContent = "The secure portal link is not configured correctly.";
        return;
    }

    if (portalUrl.protocol !== "https:" || portalUrl.hostname !== "script.google.com" || !portalUrl.pathname.includes("/macros/s/")) {
        status.textContent = "The secure portal link is not a valid Google Apps Script deployment URL.";
        return;
    }

    launchButton.disabled = false;
    launchButton.textContent = "Continue with Google";
    status.textContent = "Sign in with Google to access your private documents.";
    launchButton.addEventListener("click", () => window.location.assign(portalUrl.href));
});