---
name: Letter
id: letter
colors:
  ground: "#fbf8ff"
  surface: "#eee6f8"
  ink: "#2a1d3d"
  ink-muted: "#665879"
  line: "#d5c8e6"
  accent: "#5b2d8c"
  on-accent: "#ffffff"
fonts:
  display: "EB Garamond"
  display-weight: 500
  text: "Alegreya Sans"
  data: "Alegreya Sans"
radius: "0, with one torn or folded edge"
---

# Letter

A letter from one person. Signed, warm, and short.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Event decor and planning
- Dental, clinic or wellness
- Church, nonprofit or community
- Wedding, baby or family

## Structure

- **Home:** A single narrow column that greets the reader, says why this exists and asks one thing. Signed at the bottom.
- **Navigation:** Links inside the sentences. A small list at the foot for people who skim.
- **Pages:** The letter, Details, Gallery or Story, Reply or Give
- **The one interaction to remember:** The reply is written on the same sheet, and folds away when it is sent.

## Look

- **Type:** One book serif at 20 to 24px. Headings barely larger than the text.
- **Photography:** One or two personal photographs, set like prints tucked into the page.
- **Corners:** 0, with one torn or folded edge
- **Never:** Script fonts for whole sentences, a hero banner, a donate button louder than the reason to give.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=EB+Garamond:wght@500&family=Alegreya+Sans:wght@400;600&display=swap');
:root {
  --bg-canvas: #fbf8ff;
  --bg-surface: #eee6f8;
  --ink-primary: #2a1d3d;
  --ink-muted: #665879;
  --line: #d5c8e6;
  --accent: #5b2d8c;
  --on-accent: #ffffff;
  --font-display: 'EB Garamond';
  --font-text: 'Alegreya Sans';
  --font-data: 'Alegreya Sans';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Arc:** the whole site can be one letter with a signature. Full notes: `node design-library/tools/reference.mjs arc`
- **Basecamp:** a marker highlight kept for other people's words. Full notes: `node design-library/tools/reference.mjs basecamp`
- **Notion:** soft tints sort content without boxes inside boxes. Full notes: `node design-library/tools/reference.mjs notion`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
