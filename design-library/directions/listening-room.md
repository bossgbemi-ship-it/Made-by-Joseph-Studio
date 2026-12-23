---
name: Listening room
id: listening-room
colors:
  ground: "#1c0f12"
  surface: "#2b181c"
  ink: "#f7ebe0"
  ink-muted: "#c2a59c"
  line: "#553339"
  accent: "#f2b8a0"
  on-accent: "#1c0f12"
fonts:
  display: "Young Serif"
  display-weight: 400
  text: "Schibsted Grotesk"
  data: "Schibsted Grotesk"
radius: "0 on covers, full circle on play only"
---

# Listening room

A dark room with the record already on. Cover art brings the color.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Parties and nightlife
- Musician or label
- Music tool or creative app

## Structure

- **Home:** The current record at full size with play on it. The track list is right there, not a page away.
- **Navigation:** A player along the bottom that never stops between pages. Everything else is one short menu.
- **Pages:** Home, Records, one page per record, Shows, Shop or Support
- **The one interaction to remember:** Changing the record changes the color of the room.

## Look

- **Type:** A warm serif for titles, a compact sans for tracks and times. Track times in tabular figures.
- **Photography:** Cover art and stage photographs. The page tint is taken from the cover on screen.
- **Corners:** 0 on covers, full circle on play only
- **Never:** Fake play counts, autoplay with sound, waveform decoration that is not the real track.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Young+Serif&family=Schibsted+Grotesk:wght@400;600&display=swap');
:root {
  --bg-canvas: #1c0f12;
  --bg-surface: #2b181c;
  --ink-primary: #f7ebe0;
  --ink-muted: #c2a59c;
  --line: #553339;
  --accent: #f2b8a0;
  --on-accent: #1c0f12;
  --font-display: 'Young Serif';
  --font-text: 'Schibsted Grotesk';
  --font-data: 'Schibsted Grotesk';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Spotify:** the shell stays dark so artwork is the only color. Full notes: `node design-library/tools/reference.mjs spotify`
- **Suno:** a soft serif gives a player some feeling. Full notes: `node design-library/tools/reference.mjs suno`
- **PlayStation:** each chapter owns one full color, one at a time. Full notes: `node design-library/tools/reference.mjs playstation`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
