---
name: Faceplate
id: faceplate
colors:
  ground: "#b9c0c4"
  surface: "#d6dbdd"
  ink: "#16191b"
  ink-muted: "#3d4549"
  line: "#7c868b"
  accent: "#d8300f"
  on-accent: "#ffffff"
fonts:
  display: "Chakra Petch"
  display-weight: 600
  text: "Chakra Petch"
  data: "Share Tech Mono"
radius: "Matches real hardware: 3px keys, full circle on knobs"
---

# Faceplate

The front of a machine. Every control does something.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Musician or label
- Music tool or creative app

## Structure

- **Home:** The tool itself, working, before any explanation. Labels are printed on the panel.
- **Navigation:** A row of mode keys. The lit key is the page you are on.
- **Pages:** The machine, Sounds or Modes, Manual, Get it
- **The one interaction to remember:** Knobs turn, keys travel 2px and lamps light. All of it changes real output.

## Look

- **Type:** Small squared lettering like silkscreen. A segment or mono face only inside the display window.
- **Photography:** None needed. The interface is the picture.
- **Corners:** Matches real hardware: 3px keys, full circle on knobs
- **Never:** Knobs that do nothing, fake screws, sound before the first press.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600&family=Share+Tech+Mono&display=swap');
:root {
  --bg-canvas: #b9c0c4;
  --bg-surface: #d6dbdd;
  --ink-primary: #16191b;
  --ink-muted: #3d4549;
  --line: #7c868b;
  --accent: #d8300f;
  --on-accent: #ffffff;
  --font-display: 'Chakra Petch';
  --font-text: 'Chakra Petch';
  --font-data: 'Share Tech Mono';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Nintendo.com (2001):** warm color only for finding your way, cool color for the casing. Full notes: `node design-library/tools/reference.mjs nintendo-2001`
- **Raycast:** the marketing page can be the product at full size. Full notes: `node design-library/tools/reference.mjs raycast`
- **Storybook:** every state of a control is worth showing. Full notes: `node design-library/tools/reference.mjs storybook`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
