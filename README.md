# Made by Joseph — Cloud Studio OS (`madebyjoseph-studio-os` v4.2)

Gemini-native studio operating system, multi-page editorial architecture, luxury Google Fonts & tactile motion standards, conversion engineering, and **Auto-Drop GitHub -> Netlify CI/CD** for **Made by Joseph**.

## Style Options
Fifteen website directions and a menu that gives three options for each of twenty kinds of site.

- **Choose:** [`design-library/SITE-TYPES.md`](design-library/SITE-TYPES.md)
- **See them:** download `design-library/preview/index.html` and open it in a browser
- **How it works:** [`design-library/README.md`](design-library/README.md)

## One of One
No two clients get the same site. Each build gets a signature move, and a checker compares it with every site already shipped.

- **The method:** [`constitution/06-one-of-one.md`](constitution/06-one-of-one.md)
- **Shipped sites:** [`one-of-one/registry.json`](one-of-one/registry.json)
- **Check a new one:** `node one-of-one/tools/check.mjs path/to/FINGERPRINT.json`

## One-Shot GitHub Upload
1. **Browser Drag-and-Drop (Fastest):**
   - Open your `Made-by-Joseph-Studio` repository on GitHub -> click **uploading an existing file** -> drag all files and folders inside your studio folder into the drop box -> commit to `main`.
2. **Or Terminal Auto-Drop:**
   - Mac/Linux: `chmod +x auto-drop.sh && ./auto-drop.sh`
   - Windows PowerShell: `./auto-drop.ps1`
3. **Wire Auto-Deploy (Once per Site Repo):**
   - Copy `automation/.github/workflows/auto-drop-deploy.yml` into the site repo at `.github/workflows/auto-drop-deploy.yml`. Skip this for sites Netlify already deploys from GitHub by itself.
   - In GitHub Repo -> **Settings -> Secrets and variables -> Actions**, add:
     - `NETLIFY_AUTH_TOKEN`
     - `NETLIFY_SITE_ID`
     - `RESEND_API_KEY` *(optional, for automated deploy receipt emails)*
     - `STUDIO_NOTIFY_EMAIL` *(optional, recipient for deploy alerts)*

## Connect to Gemini
See **`CONNECTORS.md`** for exact 60-second setup instructions to import `Made-by-Joseph-Studio` directly into Gemini.
