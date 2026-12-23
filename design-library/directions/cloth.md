---
name: Cloth
id: cloth
colors:
  ground: "#1d2a78"
  surface: "#142061"
  ink: "#ffffff"
  ink-muted: "#c3caf2"
  line: "#5563b8"
  accent: "#ff8a3d"
  on-accent: "#141b4d"
fonts:
  display: "Unbounded"
  display-weight: 600
  text: "Work Sans"
  data: "Work Sans"
radius: "0 everywhere"
---

# Cloth

Pattern as structure. The textile sets the grid, not the wallpaper.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Restaurant, cafe or catering
- Food import and wholesale
- Church, nonprofit or community
- School, course or language

## Structure

- **Home:** Strips of woven pattern run the full height and the content sits in the plain strips between them.
- **Navigation:** Each strip is a section. The active one shows its full pattern.
- **Pages:** Home, Goods or Work, Story, Wholesale or Collaborate, Contact
- **The one interaction to remember:** Choosing a section weaves its strip open while the others narrow.

## Look

- **Type:** A wide confident display face kept short. Names keep their proper tone marks everywhere.
- **Photography:** Hands, markets, goods in use. Close crops that fill a whole strip.
- **Corners:** 0 everywhere
- **Never:** Mixing cloths from different peoples as decoration, naming a pattern without checking it, pattern behind reading text.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@600&family=Work+Sans:wght@400;600&display=swap');
:root {
  --bg-canvas: #1d2a78;
  --bg-surface: #142061;
  --ink-primary: #ffffff;
  --ink-muted: #c3caf2;
  --line: #5563b8;
  --accent: #ff8a3d;
  --on-accent: #141b4d;
  --font-display: 'Unbounded';
  --font-text: 'Work Sans';
  --font-data: 'Work Sans';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Mastercard:** one shape repeated with discipline becomes the identity. Full notes: `node design-library/tools/reference.mjs mastercard`
- **Clay:** neighboring sections never share a color. Full notes: `node design-library/tools/reference.mjs clay`
- **Airtable:** strong flat color can carry structured information. Full notes: `node design-library/tools/reference.mjs airtable`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
