# Drop-In Repo Adapter (`AGENTS.md` & `GEMINI.md`)
Copy this block into the root `AGENTS.md` and `GEMINI.md` of any individual Made by Joseph project repository (alongside `automation/.github/workflows/auto-drop-deploy.yml` and `templates/netlify.toml`) so dropping files into GitHub automatically runs QA and deploys to Netlify:

```markdown
# Project Rules — Governed by Made by Joseph Studio OS
This repository is engineered under the **Made by Joseph Studio Constitution** (`madebyjoseph-studio-os`).

## Mandatory Rules
1. **Multi-Page Architecture Only:** Never build endless vertical long-scroll landing pages. Structure the site across clean, dedicated pages (`/`, `/services`, `/work` or `/lookbook`, `/about`, `/book`) with tight viewport discipline (`<= 3.5` screen heights per page).
2. **Luxury Craft, Alive Tactile Motion & Conversion Core:** Make the site look and feel as expensive, bespoke, alive, and conversion-focused as humanly possible. Use curated luxury Google Fonts pairings, exact optical `clamp()` font sizing, 60/30/10 color restraint, concentric border radii, and crisp spring motion (`cubic-bezier(0.22, 1, 0.36, 1)`). Never default to purple/blue gradients, repetitive card grids, AI buzzwords, or placeholder copy.
3. **Preserve Working Systems:** Inspect existing routes, Supabase schemas, Resend workflows, and Netlify configs before modifying code. Never break active integrations.
4. **Design Direction:** Follow this repository's `DESIGN.md`. If it is missing, choose a direction from `design-library/SITE-TYPES.md` in the studio repo and write one first.
5. **Zero Shortcuts:** No dead buttons, `#` links, fake data, or unhandled errors. Test at `375x812` (mobile) and `1440x900` (desktop).
6. **Personal vs. Client Rule:** Client sites stay 100% dedicated to the client's brand and conversion goals. Personal Made by Joseph builds additionally include a live GitHub component and automated Resend email workflows.
7. **Release Gate:** Do not claim completion until all interactive flows, security headers, and responsive checks pass (`>= 90/100`).
```
