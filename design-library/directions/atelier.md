---
name: Atelier
id: atelier
colors:
  ground: "#ffffff"
  surface: "#efeeec"
  ink: "#000000"
  ink-muted: "#5c5a57"
  line: "#cfccc7"
  accent: "#000000"
  on-accent: "#ffffff"
fonts:
  display: "Bodoni Moda"
  display-weight: 400
  text: "Jost"
  data: "Jost"
radius: "0 everywhere"
---

# Atelier

A fashion-house storefront. The photograph does the talking and the interface nearly vanishes.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Braids, hair and beauty
- Photographer or videographer
- Fashion, jerseys and retail
- Real estate
- Wedding, baby or family

## Structure

- **Home:** One full-height portrait photograph, off center, bleeding off one edge. Brand name small. One line of type and one action sit in the empty side.
- **Navigation:** Brand name centered, two words either side. On mobile, the name and the word Menu.
- **Pages:** Home, Collection, one page per piece or service, House, Appointments
- **The one interaction to remember:** Pressing a photograph opens it to full height with its name and price. Pressing again closes it.

## Look

- **Type:** Display is large but light. Interface text is small, 13 to 14px, and never bold. The jump between the two carries the hierarchy.
- **Photography:** Tall portraits, one per view. Products sit on a flat warm grey tile with the caption centered beneath.
- **Corners:** 0 everywhere
- **Never:** Shadows, badges, sale stickers, two actions in one view, more than one photograph above the fold.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@400&family=Jost:wght@400;600&display=swap');
:root {
  --bg-canvas: #ffffff;
  --bg-surface: #efeeec;
  --ink-primary: #000000;
  --ink-muted: #5c5a57;
  --line: #cfccc7;
  --accent: #000000;
  --on-accent: #ffffff;
  --font-display: 'Bodoni Moda';
  --font-text: 'Jost';
  --font-data: 'Jost';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Saint Laurent:** interface text stays small so photography carries all the color; form fields are a single underline. Full notes: `node design-library/tools/reference.mjs ysl`
- **Bugatti:** no accent color at all; the outlined action is the whole button language. Full notes: `node design-library/tools/reference.mjs bugatti`
- **Ferrari:** the hero photograph supplies the depth, and corners stay square. Full notes: `node design-library/tools/reference.mjs ferrari`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
