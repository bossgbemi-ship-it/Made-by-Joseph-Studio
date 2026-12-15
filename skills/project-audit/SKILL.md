---
name: project-audit
description: Non-destructive audit and upgrade workflow for existing Made by Joseph websites and applications. Inspects live deployment, codebase, integrations, and design craft before proposing targeted improvements.
---

# Existing Project Audit Workflow

Never blindly rebuild a working Made by Joseph site. Audit first:

## Step 1: Inventory & Status Verification
1. Inspect repository files, `package.json`, `netlify.toml`, environment variables, database migrations, and live URL (if deployed).
2. Classify exact status: `Live`, `In Development`, `Prototype`, or `Planned`. Never guess or misstate status.

## Step 2: 12-Point Technical & Design Audit
Evaluate and document findings across:
1. Multi-page architecture vs. long-scroll bloat (split bloated one-pagers into crisp pages)
2. Luxury visual identity & anti-generic craft (does it look expensive and human-crafted or AI-templated?)
3. Typography pairing, exact optical font sizing, 60/30/10 color restraint & mobile responsiveness (`375px` and `1440px`)
4. Alive tactile motion, hover/press feedback & conversion flow friction
5. Navigation, broken internal routes & dead controls
6. Core user flows (booking, checkout, auth, media player, search)
7. Database & Supabase RLS security
8. Email automation (Resend) & webhook reliability
9. GitHub integration & Auto-Drop CI/CD pipeline (mandatory on personal builds)
10. Hosting, DNS, SSL & security headers
11. SEO metadata & semantic structure
12. Core Web Vitals, accessibility & contrast compliance

## Step 3: Preserve-First Upgrade Plan
1. List all working integrations and assets that **must be preserved**.
2. Propose prioritized upgrades (P0 Critical Fixes -> P1 Multi-Page Luxury Design & Conversion Elevation -> P2 Growth/Automation) and get confirmation before major structural rewrites.
