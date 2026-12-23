---
name: Poster
id: poster
colors:
  ground: "#ffd400"
  surface: "#ffffff"
  ink: "#141200"
  ink-muted: "#4a4300"
  line: "#141200"
  accent: "#141200"
  on-accent: "#ffd400"
fonts:
  display: "Anton"
  display-weight: 400
  text: "Archivo"
  data: "Archivo"
radius: "0 everywhere"
---

# Poster

A street poster. Huge type, flat color, one thing to do.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Event decor and planning
- Parties and nightlife
- Musician or label
- Restaurant, cafe or catering
- Fashion, jerseys and retail

## Structure

- **Home:** The name of the event or drop fills the width. Date, place and price sit in one hard row. The action takes the whole bottom edge.
- **Navigation:** Almost none. The next date is the navigation.
- **Pages:** Home, Dates, one page per event or drop, Info, Tickets or Order
- **The one interaction to remember:** Pressing a date repaints the page in that event's color and swaps the details in place.

## Look

- **Type:** One condensed face as wide as the screen allows. Details in a plain sans at 16 to 18px.
- **Photography:** One cut-out figure overlapping the type, or no photograph at all.
- **Corners:** 0 everywhere
- **Never:** Countdown clocks nobody asked for, false scarcity, a second typeface in the headline, gradients.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600&display=swap');
:root {
  --bg-canvas: #ffd400;
  --bg-surface: #ffffff;
  --ink-primary: #141200;
  --ink-muted: #4a4300;
  --line: #141200;
  --accent: #141200;
  --on-accent: #ffd400;
  --font-display: 'Anton';
  --font-text: 'Archivo';
  --font-data: 'Archivo';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **PayPal:** color arrives as whole bands, never as small accents. Full notes: `node design-library/tools/reference.mjs paypal`
- **Nike:** the campaign face appears once per page and nowhere else. Full notes: `node design-library/tools/reference.mjs nike`
- **Vodafone:** heavy capitals set tight act as the logo. Full notes: `node design-library/tools/reference.mjs vodafone`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
