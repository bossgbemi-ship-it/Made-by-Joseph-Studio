---
name: Broadsheet
id: broadsheet
colors:
  ground: "#ffffff"
  surface: "#f2f2f0"
  ink: "#111111"
  ink-muted: "#595959"
  line: "#c9c9c9"
  accent: "#a3160f"
  on-accent: "#ffffff"
fonts:
  display: "Newsreader"
  display-weight: 600
  text: "Libre Franklin"
  data: "Libre Franklin"
radius: "0 everywhere"
---

# Broadsheet

A newspaper front page. Dense, ranked, and quick to scan.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Photographer or videographer
- Contractor or home services
- Church, nonprofit or community
- Consultant, agency or portfolio
- School, course or language

## Structure

- **Home:** A lead story across two thirds, a column of short items beside it, and hairline rules between them. Size tells you what matters most.
- **Navigation:** Masthead across the top, sections in one row beneath it, today at the far edge.
- **Pages:** Front page, one page per section, Article, About, Contact or Tips
- **The one interaction to remember:** Section names switch the front page in place, so nobody has to scroll a feed.

## Look

- **Type:** Serif headlines at four clear sizes. Sans for bylines, dates and controls. Body at 17 to 18px, 60 to 66 characters a line.
- **Photography:** One large documentary picture for the lead. Small square crops for the rest. Every picture has a caption.
- **Corners:** 0 everywhere
- **Never:** Tinted boxes around stories, headlines all the same size, stock pictures standing in for reporting.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Newsreader:wght@600&family=Libre+Franklin:wght@400;600&display=swap');
:root {
  --bg-canvas: #ffffff;
  --bg-surface: #f2f2f0;
  --ink-primary: #111111;
  --ink-muted: #595959;
  --line: #c9c9c9;
  --accent: #a3160f;
  --on-accent: #ffffff;
  --font-display: 'Newsreader';
  --font-text: 'Libre Franklin';
  --font-data: 'Libre Franklin';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **WIRED:** square corners throughout, and a serif for both headlines and reading. Full notes: `node design-library/tools/reference.mjs wired`
- **Al Jazeera:** one accent marks sections, a second is kept only for live items. Full notes: `node design-library/tools/reference.mjs aljazeera`
- **The Verge:** the headline face is reserved for very large sizes and never shrunk. Full notes: `node design-library/tools/reference.mjs theverge`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
