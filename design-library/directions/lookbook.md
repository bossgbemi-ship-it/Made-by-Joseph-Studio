---
name: Lookbook
id: lookbook
colors:
  ground: "#f3e9ec"
  surface: "#ffffff"
  ink: "#2b0f1c"
  ink-muted: "#75505f"
  line: "#dcc5cd"
  accent: "#8a1746"
  on-accent: "#ffffff"
fonts:
  display: "Gloock"
  display-weight: 400
  text: "Figtree"
  data: "Figtree"
radius: "2px on photos, 0 on bars"
---

# Lookbook

A wall of finished work. People pick the one they want and book that exact one.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Braids, hair and beauty
- Photographer or videographer
- Event decor and planning
- Real estate
- Wedding, baby or family

## Structure

- **Home:** Opens straight on the work: three or four photos at different sizes, locked to one grid. The headline sits inside the grid as one of its cells.
- **Navigation:** Style categories are the navigation. Book stays fixed at the bottom of the screen on mobile.
- **Pages:** Home, Styles (filtered by category), one page per style, Studio, Book
- **The one interaction to remember:** Tap any photo and booking opens on that exact style with its price and time already filled in.

## Look

- **Type:** One strong serif for names and headlines. Everything else in a plain sans at 15 to 16px. Prices in tabular figures.
- **Photography:** Mixed portrait and square crops of real client work, no overlays. Name, time and price on one line below each.
- **Corners:** 2px on photos, 0 on bars
- **Never:** Equal-size photo tiles in three columns, carousels that move on their own, prices without a label saying total or added amount.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Gloock&family=Figtree:wght@400;600&display=swap');
:root {
  --bg-canvas: #f3e9ec;
  --bg-surface: #ffffff;
  --ink-primary: #2b0f1c;
  --ink-muted: #75505f;
  --line: #dcc5cd;
  --accent: #8a1746;
  --on-accent: #ffffff;
  --font-display: 'Gloock';
  --font-text: 'Figtree';
  --font-data: 'Figtree';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Pinterest:** the photo is the tile, with no inner padding; mixed heights keep the eye moving. Full notes: `node design-library/tools/reference.mjs pinterest`
- **Dribbble:** all facts about a piece sit on one line under it. Full notes: `node design-library/tools/reference.mjs dribbble`
- **Airbnb:** modest type weights, because the photographs already have the volume. Full notes: `node design-library/tools/reference.mjs airbnb`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
