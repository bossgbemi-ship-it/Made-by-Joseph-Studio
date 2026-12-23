---
name: Night drive
id: night-drive
colors:
  ground: "#05070a"
  surface: "#12171d"
  ink: "#f4f6f7"
  ink-muted: "#a3adb5"
  line: "#35404a"
  accent: "#e8edf0"
  on-accent: "#05070a"
fonts:
  display: "Saira Condensed"
  display-weight: 600
  text: "Saira"
  data: "Saira"
radius: "0, or 2px on inputs"
---

# Night drive

A car launch in a dark hangar. One machine, a few hard numbers.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Parties and nightlife
- Cars: sales, detailing, rental

## Structure

- **Home:** The vehicle side on, edge to edge, lit from above. Its name runs over the roofline and four figures sit along the ground.
- **Navigation:** Models or services as a row under the picture. Pressing one changes the picture.
- **Pages:** Home, Inventory or Services, one page per vehicle, Finance or Quote, Visit
- **The one interaction to remember:** Swiping moves along the lineup and the figures count to the next vehicle's numbers.

## Look

- **Type:** Condensed capitals for names. Light body text. Figures large and tabular with the unit small beside them.
- **Photography:** Real vehicles against dark, one light source, no filters. Details shot close: stitching, wheel, paint.
- **Corners:** 0, or 2px on inputs
- **Never:** Neon edges, carbon-fiber texture, lens flare, specs the client has not confirmed.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@600&family=Saira:wght@400;600&display=swap');
:root {
  --bg-canvas: #05070a;
  --bg-surface: #12171d;
  --ink-primary: #f4f6f7;
  --ink-muted: #a3adb5;
  --line: #35404a;
  --accent: #e8edf0;
  --on-accent: #05070a;
  --font-display: 'Saira Condensed';
  --font-text: 'Saira';
  --font-data: 'Saira';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **BMW M:** heavy display against light body text is the signature. Full notes: `node design-library/tools/reference.mjs bmw-m`
- **Tesla:** one message per screen and almost no interface. Full notes: `node design-library/tools/reference.mjs tesla`
- **Lamborghini:** true black, and one color that only ever means act. Full notes: `node design-library/tools/reference.mjs lamborghini`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
