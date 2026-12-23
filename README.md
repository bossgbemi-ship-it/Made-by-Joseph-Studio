# Made by Joseph — Cloud Studio OS (`madebyjoseph-studio-os` v4.1)

Gemini-native studio operating system, multi-page editorial architecture, luxury Google Fonts & tactile motion standards, conversion engineering, and **Auto-Drop GitHub -> Netlify CI/CD** for **Made by Joseph**.

## Style Options
Fifteen website directions and a menu that gives three options for each of twenty kinds of site.

- **Choose:** [`design-library/SITE-TYPES.md`](design-library/SITE-TYPES.md)
- **See them:** download `design-library/preview/index.html` and open it in a browser
- **How it works:** [`design-library/README.md`](design-library/README.md)

## One-Shot GitHub Upload
1. **Browser Drag-and-Drop (Fastest):**
   - Open your `madebyjoseph-studio-os` repository on GitHub -> click **uploading an existing file** -> drag all files and folders inside `madebyjoseph-studio-os/` into the drop box -> commit to `main`.
2. **Or Terminal Auto-Drop:**
   - Mac/Linux: `chmod +x auto-drop.sh && ./auto-drop.sh`
   - Windows PowerShell: `./auto-drop.ps1`
3. **Wire Auto-Deploy Secrets (Once per Site Repo):**
   - In GitHub Repo -> **Settings -> Secrets and variables -> Actions**, add:
     - `NETLIFY_AUTH_TOKEN`
     - `NETLIFY_SITE_ID`
     - `RESEND_API_KEY` *(optional, for automated deploy receipt emails)*
     - `STUDIO_NOTIFY_EMAIL` *(optional, recipient for deploy alerts)*

## Connect to Gemini
See **`CONNECTORS.md`** for exact 60-second setup instructions to import `madebyjoseph-studio-os` directly into Gemini.
