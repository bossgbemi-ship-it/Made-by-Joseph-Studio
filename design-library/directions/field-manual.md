---
name: Field manual
id: field-manual
colors:
  ground: "#eef0ea"
  surface: "#e2e5dc"
  ink: "#1c211a"
  ink-muted: "#535a4e"
  line: "#8f9788"
  accent: "#b03a00"
  on-accent: "#ffffff"
fonts:
  display: "IBM Plex Mono"
  display-weight: 600
  text: "IBM Plex Mono"
  data: "IBM Plex Mono"
radius: "0 everywhere"
---

# Field manual

A printed equipment manual. One type size, ruled boxes, straight answers.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Delivery and logistics
- Music tool or creative app
- Software and dashboards
- Consultant, agency or portfolio

## Structure

- **Home:** A contents page. What it does in two sentences, then a ruled table of parts that open in place.
- **Navigation:** A contents column that hangs in the left margin. On mobile it becomes the first screen.
- **Pages:** Contents, How it works, Specs, Prices, Contact
- **The one interaction to remember:** Callouts on the diagram and rows in the table light up together when either one is pressed.

## Look

- **Type:** One monospace at one size. Hierarchy comes from weight, rules and position.
- **Photography:** Line diagrams with numbered callouts. Photographs only of the real tool, on a plain ground.
- **Corners:** 0 everywhere
- **Never:** Fake terminal windows, blinking cursors, green text on black, any large headline.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&display=swap');
:root {
  --bg-canvas: #eef0ea;
  --bg-surface: #e2e5dc;
  --ink-primary: #1c211a;
  --ink-muted: #535a4e;
  --line: #8f9788;
  --accent: #b03a00;
  --on-accent: #ffffff;
  --font-display: 'IBM Plex Mono';
  --font-text: 'IBM Plex Mono';
  --font-data: 'IBM Plex Mono';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **PlanetScale:** one type size for the whole site; emphasis comes from reversing text. Full notes: `node design-library/tools/reference.mjs planetscale`
- **Svelte:** a tool site that reads like a book, with color kept for links and active states. Full notes: `node design-library/tools/reference.mjs svelte`
- **HashiCorp:** each product keeps one color through every page it appears on. Full notes: `node design-library/tools/reference.mjs hashicorp`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
