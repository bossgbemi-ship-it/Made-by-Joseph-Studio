---
name: Workshop
id: workshop
colors:
  ground: "#dfe5ea"
  surface: "#ffffff"
  ink: "#17212b"
  ink-muted: "#4b5a68"
  line: "#8d9cab"
  accent: "#c8401a"
  on-accent: "#ffffff"
fonts:
  display: "Barlow Condensed"
  display-weight: 700
  text: "Barlow"
  data: "Barlow"
radius: "0 everywhere"
---

# Workshop

A job sheet on a clipboard. Scope, price, dates, proof.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Contractor or home services
- Delivery and logistics

## Structure

- **Home:** A real finished job laid out like a drawing: the picture, its measurements, how long it took. Phone number in the header at reading size.
- **Navigation:** Trades down the side like tabs on a binder. Call and Get an estimate always in reach.
- **Pages:** Home, Work (by trade), one page per job, Areas and licence, Estimate
- **The one interaction to remember:** Drag a line across one job photo to move between before and after.

## Look

- **Type:** Condensed bold for labels and job names, like stencil on a crate. Body plain and generous.
- **Photography:** Before and after from the same spot. Real crew, real sites, daylight.
- **Corners:** 0 everywhere
- **Never:** Hard-hat stock photos, licence numbers not yet confirmed (mark them PENDING in red), star ratings nobody gave.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Barlow:wght@400;600&display=swap');
:root {
  --bg-canvas: #dfe5ea;
  --bg-surface: #ffffff;
  --ink-primary: #17212b;
  --ink-muted: #4b5a68;
  --line: #8d9cab;
  --accent: #c8401a;
  --on-accent: #ffffff;
  --font-display: 'Barlow Condensed';
  --font-text: 'Barlow';
  --font-data: 'Barlow';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **DJI:** square tiles with a visible gutter, one product to a tile. Full notes: `node design-library/tools/reference.mjs dji`
- **IBM:** flat square structure, and light type against heavy rules. Full notes: `node design-library/tools/reference.mjs ibm`
- **Dell (1996):** each product line owns one flat color and keeps it. Full notes: `node design-library/tools/reference.mjs dell-1996`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
