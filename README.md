# Made by Joseph Studio

The working rules behind every site I build: design standards, engineering checks and release gates, written so that AI coding tools and people follow the same ones.

```mermaid
flowchart LR
  B[Client brief] --> D[Pick from three<br/>style directions]
  D --> R[Build under<br/>the studio rules]
  R --> A[Automated browser audit,<br/>phone and desktop]
  A -- fails --> R
  A -- passes --> L[Deploy]
```

| Part | What it does |
| :--- | :--- |
| [`constitution/`](constitution) | Rules for design, engineering, security, quality and motion |
| [`automation/scripts/audit-site.mjs`](automation/scripts/audit-site.mjs) | Opens a site in a real browser at 375 and 1440 pixels and fails it for errors or overflow |
| [`design-library/`](design-library) | Fifteen style directions, with three options for each of twenty kinds of site |
| [`agents/`](agents) and [`skills/`](skills) | Roles and step by step procedures for AI tools |

## Style options
Fifteen website directions and a menu that gives three options for each of twenty kinds of site.

- **Choose:** [`design-library/SITE-TYPES.md`](design-library/SITE-TYPES.md)
- **See them:** download `design-library/preview/index.html` and open it in a browser
- **How it works:** [`design-library/README.md`](design-library/README.md)

## Setup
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

## Connect an AI tool
See **`CONNECTORS.md`** for the steps to load these rules into Gemini.
