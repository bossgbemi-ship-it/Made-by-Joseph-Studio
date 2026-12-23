---
name: Front desk
id: front-desk
colors:
  ground: "#ffffff"
  surface: "#e7ecff"
  ink: "#0a1330"
  ink-muted: "#4c567a"
  line: "#b9c3e6"
  accent: "#1b3fd6"
  on-accent: "#ffffff"
fonts:
  display: "Onest"
  display-weight: 700
  text: "Onest"
  data: "Onest"
radius: "4px on fields, 0 on panels"
---

# Front desk

The task comes first. The form is the front page.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Braids, hair and beauty
- Contractor or home services
- Cars: sales, detailing, rental
- Finance, loans and insurance
- Dental, clinic or wellness
- Delivery and logistics
- Software and dashboards

## Structure

- **Home:** The booking, quote or tracking form fills the first screen, already started with a sensible default.
- **Navigation:** Book, My bookings, Prices, Help. The same four in the same place on every page.
- **Pages:** Home (the form), Prices, Areas or Services, Manage, Help
- **The one interaction to remember:** Each answer folds into a one-line summary, so the form gets shorter as you go.

## Look

- **Type:** One family. Questions large, answers larger, help text at 15px.
- **Photography:** One picture of the real place or van, so people know what to look for.
- **Corners:** 4px on fields, 0 on panels
- **Never:** Asking for an account first, hiding the price until the end, a confirmation that was not really sent.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;600;700&display=swap');
:root {
  --bg-canvas: #ffffff;
  --bg-surface: #e7ecff;
  --ink-primary: #0a1330;
  --ink-muted: #4c567a;
  --line: #b9c3e6;
  --accent: #1b3fd6;
  --on-accent: #ffffff;
  --font-display: 'Onest';
  --font-text: 'Onest';
  --font-data: 'Onest';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Uber:** the request form is the hero, with one black action. Full notes: `node design-library/tools/reference.mjs uber`
- **Cal.com:** the real calendar, not a picture of one. Full notes: `node design-library/tools/reference.mjs cal`
- **Linear:** a short ladder of surfaces shows what is on top. Full notes: `node design-library/tools/reference.mjs linear.app`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
