# 02. Engineering & Multi-Page Stack Doctrine

## Default Architecture
Match technical complexity to actual product requirements while maintaining **true multi-page separation**:
- **Editorial, Portfolio & Client Business Sites:** Clean multi-page HTML5 (`index.html`, `services.html`, `work.html`, `about.html`, `book.html`) + shared modular CSS (`assets/css/tokens.css`, `assets/css/base.css`, `assets/css/components.css`) + clean Vanilla ES Modules (`assets/js/app.js`, `assets/js/booking-drawer.js`). Zero framework bloat, sub-second page transitions, and clean Netlify pretty URLs (`/services`, `/work`, `/book`).
- **Complex Web Applications, Dashboards & Booking Engines:** React + Vite + Tailwind CSS + React Router with dedicated route views (`/`, `/services`, `/book`, `/dashboard`).
- **Database, Auth & Encryption:** Supabase (PostgreSQL, strict Row Level Security on every table, `pgsodium` / Web Crypto where sensitive records require encryption).
- **Transactional & Automated Email:** Resend (verified domain senders, idempotent webhook triggers, plain-text fallback).
- **Version Control & Auto-Drop CI/CD:** GitHub + GitHub Actions + Netlify (automatic Deploy Previews on PRs/branches; automated QA-gated Production deploys on `main`).

## Mandatory Engineering Standards
1. **Personal vs. Client Boundary:**
   - **Client Sites:** Keep the codebase, copy, and UI 100% focused on making the client's brand look expensive, alive, tactile, and high-converting.
   - **Personal / Made by Joseph Internal Sites:** Must additionally include a live GitHub integration component (e.g., repository feed, build status, or issue trigger) and automated Resend email workflows.
2. **Mobile-First & In-App Browser Resilience:** Design and test at `375x812` first, including Instagram/TikTok in-app WebView constraints (`100dvh` instead of `100vh`, safe-area insets, `>= 44x44px` tap targets, zero horizontal overflow).
3. **Real State & Error Handling:** Every async action (form submit, booking slot lock, API fetch, file upload) must handle `loading`, `success`, `empty`, and `error` states gracefully with clear user feedback.
4. **Performance Budget:**
   - Modern image formats (`WebP`/`AVIF`), explicit `width`/`height` to prevent CLS (`< 0.05`), lazy-loading below the fold.
   - Zero render-blocking third-party scripts.
   - Target Lighthouse Performance >= 92, Accessibility >= 95, Best Practices >= 95, SEO >= 95.
5. **Non-Destructive Upgrades:** When working on an existing repo, map routes, schemas, environment variables, and active webhooks before refactoring. Preserve working functionality.
