---
name: studio-brief-to-build
description: End-to-end Made by Joseph production workflow to take a project brief from industry research and multi-page luxury art direction through full-stack implementation, Playwright QA, and Auto-Drop Netlify deployment.
---

# Studio Brief-to-Build Workflow

Follow these six phases in strict order whenever building a new website or product:

## Phase 1: Brief & Scope Lock
1. Parse the request using `templates/PROJECT-BRIEF.md`.
2. Classify as **Client Build** (100% dedicated to making the client look expensive, alive, tactile, and high-converting) or **Personal Build** (additionally includes a live GitHub integration component and Resend automated email workflow).
3. Lock the multi-page site map (`/`, `/services`, `/work` or `/lookbook`, `/about`, `/book`) so no page turns into a bloated long-scroll layout.

## Phase 2: Design Research & 3-Direction Luxury Art Direction
1. Study 3–5 real design references (`design-intelligence/reference-index.md`) and niche competitors.
2. Run `skills/style-direction/SKILL.md`: take the three options for this kind of site, draft 3 distinct creative directions, select the strongest fit, and write `DESIGN.md` from `templates/DESIGN.md` (multi-page map, curated Google Fonts pairing, exact optical `clamp()` sizing, 60/30/10 palette, concentric radii, tactile motion rules).
3. Run `skills/one-of-one/SKILL.md` and pass its check before building.

## Phase 3: Conversion-First Product & Technical Architecture
1. Write `ARCHITECTURE.md` (multi-page routes, zero-friction conversion/booking drawers, Supabase tables/RLS, Resend emails, Netlify functions).

## Phase 4: Full-Stack Multi-Page Implementation & Auto-Drop Wiring
1. Build clean, semantic, zero-bloat multi-page code obeying `constitution/01` through `06`.
2. Include `netlify.toml` (security headers + clean pretty URL routing), `.env.example`, and `.github/workflows/auto-drop-deploy.yml` so dropping files to GitHub automatically deploys to Netlify.

## Phase 5: Adversarial QA & 90/100 Quality Gate
1. Run `node automation/scripts/audit-site.mjs <url>` and complete `design-intelligence/critique-scorecard.md`.
2. If score < 90/100 or any Critical Failure is found, fix all defects and re-run QA before showing the work.

## Phase 6: Client Preview Handoff
1. Deliver the live Preview URL, verification summary, and production launch checklist awaiting Joseph's approval.
