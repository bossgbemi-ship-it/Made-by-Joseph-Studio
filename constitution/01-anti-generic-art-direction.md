# 01. Multi-Page Art Direction, Luxury Typography & Editorial Craft

## Core Principle
Elite digital studios (Pentagram, Instrument, Studio Freight, Locomotive, Linear, Stripe) make websites feel unmistakable and expensive through **crisp multi-page architecture, typographic authority, exact optical sizing, spatial tension, and color restraint (60/30/10)**—never by building endless vertical scroll templates or sprinkling random gradients.

## Hard Bans (Automatic Rejection)
1. **Endless Vertical Scroll Sites:** Never cram an entire business into a single long-scroll landing page. Split content into dedicated, fast-loading pages (`/`, `/services`, `/work` or `/lookbook`, `/about`, `/book`) where each page stays focused (`<= 3.5` viewport heights).
2. **The AI Gradient Cliché:** No indigo/purple/cyan mesh gradients, glowing hero blobs, or unmotivated neon dark themes.
3. **Cardocalypse:** Do not wrap every paragraph, stat, or feature in identical bordered rounded cards in a 3-column symmetric grid. Use editorial asymmetric grids, `1px` hairline rules, numbered index tables, lookbook split panels, and segmented interactive views.
4. **Generic Hero Formula:** Never default to `[Pill Badge] + [Oversized 2-line H1] + [2-sentence muted subtext] + [2 buttons] + [Floating fake dashboard]`.
5. **AI Slop Copywriting:** Ban words like *"Elevate"*, *"Unleash"*, *"Seamless"*, *"Cutting-edge"*, *"Revolutionize"*, *"Delve"*, and *"Next-gen"*. Write concrete, authoritative, editorial copy.
6. **Default Font Laziness:** Never leave a site on bare `Inter` / `Roboto` / `Arial` with flat hierarchy. Every project must define a deliberate, high-craft font pairing and exact optical scale in `DESIGN.md`.

## Multi-Page Navigation & Viewport Budget
- **Persistent Architectural Top Bar:** Clean brand wordmark, 4–5 clear page links with active route indicator (`aria-current="page"`), and 1 high-contrast primary conversion button (`Book Now` / `Start Project`). On mobile (`375px`), use a refined full-height slide-over menu drawer + sticky thumb-zone CTA bar.
- **No Vertical Walls:** Inside any page, replace long vertical lists with interactive category tabs, progressive click-to-expand disclosures (`<details>` / custom accordion), or paginated/filterable galleries.

## Luxury Typography & Exact Font Sizing Standard
Every site must load its fonts cleanly (`preconnect` to `fonts.googleapis.com` & `fonts.gstatic.com`, `display=swap`) and enforce this optical scale:

### 1. Approved Luxury & Editorial Font Pairings (Select by Brand Persona)
| Aesthetic Direction | Display / Headline Font | UI & Body Font | Mono / Pricing / Index Font |
| :--- | :--- | :--- | :--- |
| **Luxury Editorial & Beauty** *(e.g., Braids by Tosin, Couture, Hospitality)* | `Cormorant Garamond` (500, 600, Italic) or `Instrument Serif` | `Plus Jakarta Sans` (400, 500, 600) | `JetBrains Mono` (400, 500) |
| **Architectural Studio & High-Craft Tech** *(e.g., Made by Joseph, Agencies)* | `Syne` (600, 700) or `Space Grotesk` (500, 700) | `Inter Tight` or `DM Sans` (400, 500) | `Space Mono` or `JetBrains Mono` |
| **Modern Luxury Commerce & Lifestyle** *(e.g., Omofresh, Retail, Real Estate)* | `Playfair Display` (500, 600, Italic) or `Fraunces` (optical soft) | `Manrope` (400, 500, 600) | `IBM Plex Mono` (400, 500) |
| **Cultural Music, Media & Nightlife** *(e.g., O.G.A, Labels, Events)* | `Unbounded` (600, 700) or `Bricolage Grotesque` (600, 800) | `Work Sans` or `DM Sans` (400, 500) | `JetBrains Mono` (500) |
| **High-Trust Fintech, Auto & B2B** *(e.g., OKO, ARISOGA, TAKEM)* | `Plus Jakarta Sans` (600, 700) or `Outfit` (600, 700) | `Inter` (400, 500, 600) | `JetBrains Mono` (400, 500) |

### 2. Exact Optical Type Scale & Micro-Typography Rules
- **Display Hero (`--text-hero`):** `clamp(2.75rem, 6.2vw, 5.5rem)` | `line-height: 0.98` | `letter-spacing: -0.04em` | `text-wrap: balance`
- **Page / Section Title (`--text-h2`):** `clamp(1.85rem, 3.6vw, 3.25rem)` | `line-height: 1.06` | `letter-spacing: -0.03em` | `text-wrap: balance`
- **Editorial Subhead / Item Title (`--text-h3`):** `clamp(1.2rem, 1.8vw, 1.65rem)` | `line-height: 1.22` | `letter-spacing: -0.02em`
- **Lead Editorial Copy (`--text-lead`):** `clamp(1.0625rem, 1.3vw, 1.25rem)` | `line-height: 1.55` | `max-width: 58ch`
- **Body Copy (`--text-body`):** `1rem` (`16px` minimum on mobile to prevent iOS Safari zoom) | `line-height: 1.62` | `max-width: 65ch` | `text-wrap: pretty`
- **Eyebrow / Kicker (`--text-kicker`):** `0.75rem` (`12px`) | `font-weight: 600` | `letter-spacing: 0.14em` | `text-transform: uppercase`
- **Prices, Durations, Counters & Tables:** Mandatory `font-variant-numeric: tabular-nums` so numbers align cleanly and never jitter during live updates.

## 60 / 30 / 10 Color Architecture
- **60% Dominant Ground (`--bg-canvas`):** Rich warm bone (`#F7F4EF`), deep obsidian (`#0D0D0F`), or bespoke brand ground.
- **30% Structural Surface (`--bg-surface` & `1px` hairline borders):** Subtle tonal shift (`4–8%` luminance difference) rather than heavy muddy drop shadows.
- **10% High-Intent Accent (`--accent` & `--ink-primary`):** Reserved strictly for primary conversion actions, active route/tab states, and focal cues. WCAG AA (`>= 4.5:1`) contrast verified.
