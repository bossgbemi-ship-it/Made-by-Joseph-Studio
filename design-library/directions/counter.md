---
name: Counter
id: counter
colors:
  ground: "#12402f"
  surface: "#0d3125"
  ink: "#fff6df"
  ink-muted: "#c5d3bd"
  line: "#3f6a56"
  accent: "#ffc94d"
  on-accent: "#12402f"
fonts:
  display: "Chonburi"
  display-weight: 400
  text: "Karla"
  data: "Karla"
radius: "0 on the board, 3px on controls"
---

# Counter

The menu board behind the till. Read it, point, order.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Restaurant, cafe or catering
- Food import and wholesale
- Fashion, jerseys and retail

## Structure

- **Home:** The menu itself, priced, on the first screen. Opening hours and the address sit beside it.
- **Navigation:** Menu sections. The order total stays at the bottom of the screen.
- **Pages:** Menu, one page per dish or product group, Visit, Catering or Wholesale, Order
- **The one interaction to remember:** Press an item and it is written onto your order slip, with the total updating.

## Look

- **Type:** A characterful face for dish names, a plain one for everything else. Prices line up down the right edge.
- **Photography:** Food from directly above on the real plate, or packshots on one flat color.
- **Corners:** 0 on the board, 3px on controls
- **Never:** A PDF menu, prices that differ between pages, photos of food they do not sell.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Chonburi&family=Karla:wght@400;600&display=swap');
:root {
  --bg-canvas: #12402f;
  --bg-surface: #0d3125;
  --ink-primary: #fff6df;
  --ink-muted: #c5d3bd;
  --line: #3f6a56;
  --accent: #ffc94d;
  --on-accent: #12402f;
  --font-display: 'Chonburi';
  --font-text: 'Karla';
  --font-data: 'Karla';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Starbucks:** four shades of one color, each with its own job. Full notes: `node design-library/tools/reference.mjs starbucks`
- **Square:** a serif with personality warms up a commerce layout. Full notes: `node design-library/tools/reference.mjs squareup`
- **mydealz:** dense listings stay readable when every row has the same bones. Full notes: `node design-library/tools/reference.mjs mydealz`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
