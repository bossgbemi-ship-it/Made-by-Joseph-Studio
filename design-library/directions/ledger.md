---
name: Ledger
id: ledger
colors:
  ground: "#f6fbf7"
  surface: "#e0f0e5"
  ink: "#0d2b20"
  ink-muted: "#496558"
  line: "#b5cfbf"
  accent: "#0b5b3e"
  on-accent: "#ffffff"
fonts:
  display: "Schibsted Grotesk"
  display-weight: 700
  text: "Schibsted Grotesk"
  data: "Spline Sans Mono"
radius: "2px on controls, 0 on tables"
---

# Ledger

A well-kept account book. The numbers are the design.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Cars: sales, detailing, rental
- Food import and wholesale
- Finance, loans and insurance
- Real estate
- Software and dashboards

## Structure

- **Home:** A working calculator or comparison with one real question answered. The explanation sits beside it, not above it.
- **Navigation:** The questions people arrive with: What it costs, Do I qualify, How it works, Talk to someone.
- **Pages:** Home, Rates or Plans, Calculator, How it works, Apply or Call
- **The one interaction to remember:** Drag one figure and every number that depends on it moves with it, with the working shown.

## Look

- **Type:** A sturdy sans, figures in mono, right-aligned. The answer is the biggest thing on the page.
- **Photography:** Very little. The adviser's real portrait, and nothing staged.
- **Corners:** 2px on controls, 0 on tables
- **Never:** Guaranteed results, rates without a date and source, stacks of coins, shaking hands.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;600;700&family=Spline+Sans+Mono:wght@400;600&display=swap');
:root {
  --bg-canvas: #f6fbf7;
  --bg-surface: #e0f0e5;
  --ink-primary: #0d2b20;
  --ink-muted: #496558;
  --line: #b5cfbf;
  --accent: #0b5b3e;
  --on-accent: #ffffff;
  --font-display: 'Schibsted Grotesk';
  --font-text: 'Schibsted Grotesk';
  --font-data: 'Spline Sans Mono';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **NerdWallet:** pale washes separate sections, and rows need only one rule. Full notes: `node design-library/tools/reference.mjs nerdwallet`
- **Ramp:** one bright fill marks the main action and nothing else. Full notes: `node design-library/tools/reference.mjs ramp`
- **Wise:** money sites can be loud and still feel safe. Full notes: `node design-library/tools/reference.mjs wise`
- **Stripe:** tabular figures anywhere money appears. Full notes: `node design-library/tools/reference.mjs stripe`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
