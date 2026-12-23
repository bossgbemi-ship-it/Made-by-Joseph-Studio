#!/usr/bin/env node
// Builds the written directions, the site-type menu and the preview page from directions.mjs.
// Usage: node design-library/tools/build.mjs          write files
//        node design-library/tools/build.mjs --check  fail if a color pair or link is broken, or files are out of date
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { directions, siteTypes } from '../directions.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const library = JSON.parse(gunzipSync(readFileSync(join(root, 'source/references.json.gz'))));
const problems = [];

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const byId = Object.fromEntries(directions.map((d) => [d.id, d]));

for (const d of directions) {
  const [ground, surface, ink, muted, , accent, onAccent] = d.c;
  for (const [label, a, b] of [['ink on ground', ink, ground], ['ink on surface', ink, surface],
    ['muted on ground', muted, ground], ['muted on surface', muted, surface], ['text on accent', onAccent, accent]]) {
    const ratio = contrast(a, b);
    if (ratio < 4.5) problems.push(`${d.id}: ${label} is ${ratio.toFixed(2)}:1, needs 4.5:1`);
  }
  for (const [slug] of d.refs) if (!library.files[slug]) problems.push(`${d.id}: no reference called ${slug}`);
}
for (const [name, , ids] of siteTypes) {
  if (new Set(ids).size !== 3) problems.push(`${name}: needs three different directions`);
  ids.forEach((id) => byId[id] || problems.push(`${name}: no direction called ${id}`));
}
for (const d of directions) if (!siteTypes.some((s) => s[2].includes(d.id))) problems.push(`${d.id}: not offered for any site type`);

const fontUrl = (d) => 'https://fonts.googleapis.com/css2?' + [...new Set([d.f[0], d.f[2], d.f[3]])]
  .map((f) => `family=${f.replaceAll(' ', '+')}` + (single.has(f) ? '' : `:wght@${weights(d, f)}`)).join('&') + '&display=swap';
const single = new Set(['Gloock', 'Anton', 'Young Serif', 'Chonburi', 'Share Tech Mono']);
const weights = (d, f) => [...new Set([...(f === d.f[0] ? [d.f[1]] : []), ...(f === d.f[2] || f === d.f[3] ? [400, 600] : [])])].sort().join(';');

const page = (d) => `---
name: ${d.name}
id: ${d.id}
colors:
  ground: "${d.c[0]}"
  surface: "${d.c[1]}"
  ink: "${d.c[2]}"
  ink-muted: "${d.c[3]}"
  line: "${d.c[4]}"
  accent: "${d.c[5]}"
  on-accent: "${d.c[6]}"
fonts:
  display: "${d.f[0]}"
  display-weight: ${d.f[1]}
  text: "${d.f[2]}"
  data: "${d.f[3]}"
radius: "${d.radius}"
---

# ${d.name}

${d.line}

> Generated from \`design-library/directions.mjs\`. This is a starting point, not a skin. Keep the structure. Replace the colors, pictures and words with the client's own before anyone sees it.

## Works for

${siteTypes.filter((s) => s[2].includes(d.id)).map((s) => `- ${s[0]}`).join('\n')}

## Structure

- **Home:** ${d.home}
- **Navigation:** ${d.nav}
- **Pages:** ${d.pages}
- **The one interaction to remember:** ${d.signature}

## Look

- **Type:** ${d.type}
- **Photography:** ${d.photo}
- **Corners:** ${d.radius}
- **Never:** ${d.never}

## Tokens

\`\`\`css
@import url('${fontUrl(d)}');
:root {
  --bg-canvas: ${d.c[0]};
  --bg-surface: ${d.c[1]};
  --ink-primary: ${d.c[2]};
  --ink-muted: ${d.c[3]};
  --line: ${d.c[4]};
  --accent: ${d.c[5]};
  --on-accent: ${d.c[6]};
  --font-display: '${d.f[0]}';
  --font-text: '${d.f[2]}';
  --font-data: '${d.f[3]}';
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
\`\`\`

Ink and muted ink pass 4.5:1 on both ground and surface, and so does text on the accent. Check again after swapping in client colors.

## Studied from

${d.refs.map(([s, why]) => `- **${library.files[s]?.title ?? s}:** ${why}. Full notes: \`node design-library/tools/reference.mjs ${s}\``).join('\n')}

Take the lesson, never the look. No logos, brand colors, brand fonts or copy from any of these.
`;

const menu = `# Style options by kind of site

Generated from \`directions.mjs\`. Three options each: the first is the safest fit, the third is the boldest. All three differ in layout, not only in color.

| Kind of site | The visitor came to | Safest | Middle | Boldest |
| :--- | :--- | :--- | :--- | :--- |
${siteTypes.map(([n, job, ids]) => `| ${n} | ${job} | ${ids.map((i) => `[${byId[i].name}](directions/${i}.md)`).join(' | ')} |`).join('\n')}

Not listed? Start from what the visitor came to do and pick the row with the closest job.
`;

const groups = {};
for (const [slug, f] of Object.entries(library.files)) (groups[f.group] ??= []).push([slug, f]);
const usedBy = (slug) => directions.filter((d) => d.refs.some((r) => r[0] === slug)).map((d) => d.name).join(', ');
const catalog = `# Reference catalog

All ${Object.keys(library.files).length} design studies from [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), MIT licensed, saved at commit \`${library.commit.slice(0, 7)}\`. Full text is in \`source/references.json.gz\`.

Read one: \`node design-library/tools/reference.mjs ferrari\`. Search them: \`node design-library/tools/reference.mjs --find "square corners"\`.

These describe other companies' brands. Use them to learn how a page is built. Never ship a client site that looks like one of them.

${Object.entries(groups).map(([g, items]) => `## ${g}\n\n| Name to use | Company | Used in |\n| :--- | :--- | :--- |\n${items.map(([s, f]) => `| \`${s}\` | ${f.title} | ${usedBy(s)} |`).join('\n')}`).join('\n\n')}
`;

const data = JSON.stringify({ directions: directions.map(({ id, name, line, c, f, home, nav, signature, never, refs }) => ({ id, name, line, c, f, home, nav, signature, never, refs: refs.map((r) => library.files[r[0]]?.title) })), siteTypes });
const template = join(root, 'preview/template.html');
const out = new Map(directions.map((d) => [`directions/${d.id}.md`, page(d)]));
out.set('SITE-TYPES.md', menu).set('CATALOG.md', catalog);
if (existsSync(template)) out.set('preview/index.html', readFileSync(template, 'utf8').replace('/*DATA*/', () => data));

for (const [file, text] of out) {
  const path = join(root, file);
  if (!check) writeFileSync(path, text);
  else if (!existsSync(path) || readFileSync(path, 'utf8') !== text) problems.push(`${file} is out of date. Run build.mjs`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${directions.length} directions, ${siteTypes.length} site types, ${Object.keys(library.files).length} references. All checks passed.`);
