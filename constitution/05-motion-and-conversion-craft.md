# 05. Alive Tactile Motion & Conversion Architecture

Made by Joseph sites must feel **physically alive, tactile, and engineered around business conversion**—with crisp multi-page pacing rather than exhausting vertical scroll pages.

## 1. Tactile Surface & Optical Geometry
- **Concentric Border Radii:** Whenever a button, image, or inner panel sits inside a container, enforce `outerRadius = innerRadius + padding` so curves feel bespoke and machined.
- **Hairline Precision:** Use crisp `1px solid` borders (`rgba(0,0,0,0.09)` on light surfaces, `rgba(255,255,255,0.11)` on dark surfaces) paired with subtle surface luminance steps rather than heavy, blurry drop shadows.
- **Tactile Physical Response:**
  - Every primary button and interactive service row responds immediately on press (`transform: scale(0.982)` over `90ms`) and hover (subtle border/background shift + directional arrow translation `translateX(3px)`).
  - Asymmetric button padding when pairing icon + label (`padding-left: 1.1rem; padding-right: 1.35rem`) so optical weight sits dead center.

## 2. Alive Motion Choreography & Page Transitions
- **Purposeful Physics:**
  - Drawers, bottom sheets, modals, and panel transitions: `cubic-bezier(0.22, 1, 0.36, 1)` (`220ms–340ms` smooth exponential deceleration).
  - Exits / dismissals: `cubic-bezier(0.4, 0, 1, 1)` (`150ms–210ms`).
  - Page & tab transitions: smooth `180ms` opacity + `8px` vertical settle when switching routes or segmented tabs so multi-page navigation feels seamless and alive.
- **GPU-Only Properties:** Animate strictly `transform`, `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, or `margin`. Never use `transition: all`.
- **Accessibility:** Wrap non-essential motion in `@media (prefers-reduced-motion: no-preference)`.

## 3. Conversion as the Core of Every Business Site
- **3-Second Above-the-Fold Authority (`/` Home Page):** Before scrolling, a visitor immediately sees: (1) who the brand is, (2) the exact transformation/service offered, and (3) one high-contrast primary conversion action plus direct pathways to `/services` and `/work`.
- **Zero-Friction Conversion Mechanics Across Every Page:**
  - **Service & Salon Businesses:** Dedicated `/services` configurator with live price + duration calculation, add-on toggles, and an instant slide-over / mobile bottom-sheet booking drawer accessible from every page—no forced account creation.
  - **Agencies & Portfolios:** Dedicated `/work` index with live previews and a fast `/inquire` scoping page.
  - **Product & Commerce Sites:** Instant variant/tier selection, transparent pricing in `tabular-nums`, and sticky mobile conversion bar (`env(safe-area-inset-bottom)`).
- **Proof Over Adjectives:** Replace generic praise with real deliverables, turnaround windows, transparent policies, and verifiable client outcomes.
