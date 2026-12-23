---
name: Practice
id: practice
colors:
  ground: "#e9f0f4"
  surface: "#ffffff"
  ink: "#12303f"
  ink-muted: "#4b6472"
  line: "#bccdd6"
  accent: "#1f5f7a"
  on-accent: "#ffffff"
fonts:
  display: "Literata"
  display-weight: 400
  text: "Hanken Grotesk"
  data: "Hanken Grotesk"
radius: "4px on controls, 0 on photos"
---

# Practice

A calm consulting room. Plain sentences and plenty of air.

> Generated from `design-library/directions.mjs`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

- Finance, loans and insurance
- Dental, clinic or wellness
- Consultant, agency or portfolio
- School, course or language

## Structure

- **Home:** One honest sentence set large, then the three things people come in for, each written as a question.
- **Navigation:** Four plain words and the phone number.
- **Pages:** Home, What we help with, one page per service, People, Book a visit
- **The one interaction to remember:** Choose what is bothering you and the page answers with who you would see, how long it takes and what it costs.

## Look

- **Type:** A reading serif at large size and normal weight. Sans for controls. Nothing in capitals.
- **Photography:** The real rooms and the real people, in window light. Eyes to camera.
- **Corners:** 4px on controls, 0 on photos
- **Never:** Stock doctors, claims about outcomes, before and after pictures without consent, anything that hurries a worried person.

## Tokens

```css
@import url('https://fonts.googleapis.com/css2?family=Literata:wght@400&family=Hanken+Grotesk:wght@400;600&display=swap');
:root {
  --bg-canvas: #e9f0f4;
  --bg-surface: #ffffff;
  --ink-primary: #12303f;
  --ink-muted: #4b6472;
  --line: #bccdd6;
  --accent: #1f5f7a;
  --on-accent: #ffffff;
  --font-display: 'Literata';
  --font-text: 'Hanken Grotesk';
  --font-data: 'Hanken Grotesk';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

- **Oura:** one decisive action color against an otherwise quiet page. Full notes: `node design-library/tools/reference.mjs oura`
- **McKinsey:** large light type can carry authority without shouting. Full notes: `node design-library/tools/reference.mjs mckinsey`
- **Anthropic:** a short lead phrase that runs straight on into a serif sentence. Full notes: `node design-library/tools/reference.mjs anthropic`

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
