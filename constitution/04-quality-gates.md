# 04. Production Quality Gates (90/100 Minimum)

Every site or major feature must be scored honestly with evidence before presentation or launch.

## Scoring Rubric (100 Points Total)
| Category | Max Points | Evaluation Criteria |
| :--- | :---: | :--- |
| **Creative Originality & Luxury Feel** | 20 | Looks expensive and bespoke; zero AI template tropes; backed by documented design research. |
| **Typography & Visual Execution** | 20 | Curated Google Fonts pairing, exact optical `clamp()` sizing, 60/30/10 palette restraint, concentric radii, crisp media. |
| **Multi-Page Flow, Tactile UX & Conversion** | 15 | True multi-page architecture (no endless scroll), responsive tactile feedback, smooth spring motion, zero-friction CTA/booking flow, tested on `375x812` & `1440x900`. |
| **Engineering Quality** | 20 | Clean modular code, zero console/network errors, proper state handling, no dead dependencies. |
| **Functional Completeness** | 15 | Every route, button, link, form, booking flow, email trigger, and integration works end-to-end. |
| **Accessibility & Performance** | 10 | Semantic landmarks, keyboard focus states, contrast compliance, fast initial load. |

**Minimum Passing Score:** `90 / 100`

## Automatic Critical Failures (Instant Rejection Regardless of Score)
- A signature move already used on another Made by Joseph site (`node one-of-one/tools/check.mjs`).
- Dumping an entire business into a bloated single-page long-scroll template instead of proper multi-page architecture.
- Any exposed secret, API key, or missing Supabase RLS policy on sensitive tables.
- Any broken primary user flow or 404 on internal multi-page routes.
- Horizontal overflow or unusable navigation on `375px` mobile viewport.
- Unverified claims ("tested and working" without Playwright/browser output or live preview check).
- Placeholder text ("Lorem ipsum") or fake metrics left in a client-facing preview.
