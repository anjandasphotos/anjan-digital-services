# Anjan Digital Services website

Static website for GitHub Pages. Open `index.html` in a browser for a basic local preview, or use VS Code Live Server for a closer local preview.

## Pages
- `index.html` — home
- `about.html` — about
- `services.html` — all 30 approved service categories
- `downloads.html` — searchable/filterable catalogue of 95 unique PDF guides
- `contact.html` — service location and WhatsApp contact links
- `service-desk.html` — launcher for the separately deployed Google Drive portal
- `faq.html`, `privacy.html`, `terms.html` — FAQ and policy pages

## Publish with GitHub Pages
1. Extract this ZIP.
2. Open the extracted project folder in VS Code.
3. Review the site locally, including the Downloads page and WhatsApp links.
4. Commit and push the files to the `main` branch of `anjandasphotos/anjan-digital-services`.
5. In GitHub, open **Settings → Pages** and confirm the published branch/folder matches your existing configuration.
6. Wait for the Pages deployment to finish, then test the live site on mobile and desktop.

## Important
- Temporary WhatsApp destination: `123456789` (`https://wa.me/123456789`). Replace it with the confirmed business number before production.
- Public location is only `Kolkata`; no home address or map is included.
- Phone calling is shown as “Coming Soon”.
- The public site is static. The Google Drive customer portal is deployed separately as a Google Apps Script web app; see `apps-script/README.md`.
- The portal sign-in launcher remains disabled until its deployed Apps Script `/exec` URL is added to `assets/js/portal-config.js`; server actions also fail closed until `PORTAL_ENABLED` is set after security and account-isolation tests.
- Review the Privacy Policy, Terms & Conditions and service descriptions against your actual business practices before publishing.
- The downloads folder contains 140 PDFs, including 45 byte-identical duplicates. The catalogue exposes the 95 unique guides once each.
