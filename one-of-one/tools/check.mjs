#!/usr/bin/env node
// Compares a new site with every site already shipped, so no two clients get the same one.
// Usage: node one-of-one/tools/check.mjs path/to/FINGERPRINT.json   check a new site
//        node one-of-one/tools/check.mjs --registry                 check shipped sites against each other
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const registry = JSON.parse(readFileSync(join(here, '../registry.json'), 'utf8'));
const required = ['site', 'direction', 'one_thing', 'signature', 'main_action_axis', 'display_font', 'ground', 'accent', 'navigation'];
const filler = new Set('a an and are as at by for from in into is it of on one or that the their to up with you your page site'.split(' '));

const words = (s) => new Set((s || '').toLowerCase().match(/[a-z0-9]+/g)?.filter((w) => !filler.has(w)).map((w) => w.replace(/(ing|ed|es|s)$/, '')) || []);
const overlap = (a, b) => {
  const x = words(a), y = words(b);
  if (!x.size || !y.size) return 0;
  return [...x].filter((w) => y.has(w)).length / Math.min(x.size, y.size);
};
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const near = (a, b) => /^#[0-9a-f]{6}$/i.test(a || '') && /^#[0-9a-f]{6}$/i.test(b || '') && Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i])) < 40;
const same = (a, b) => !!a && !!b && a.trim().toLowerCase() === b.trim().toLowerCase();

export function compare(a, b) {
  const shared = [];
  if (same(a.direction, b.direction)) shared.push('direction');
  if (same(a.display_font, b.display_font)) shared.push('display font');
  if (near(a.ground, b.ground)) shared.push('ground color');
  if (near(a.accent, b.accent)) shared.push('accent color');
  if (same(a.main_action_axis, b.main_action_axis)) shared.push('main action');
  if (overlap(a.navigation, b.navigation) >= 0.6) shared.push('navigation');
  const signature = overlap(a.signature, b.signature) >= 0.6;
  return { shared, signature, fail: signature || shared.length >= 3 };
}

const arg = process.argv[2];
if (!arg) { console.error('Give a FINGERPRINT.json path, or --registry.'); process.exit(2); }
let failed = false;
const report = (a, b) => {
  const { shared, signature, fail } = compare(a, b);
  if (fail) failed = true;
  if (fail || shared.length === 2) console.log(`${fail ? 'FAIL' : 'CLOSE'}  ${a.site} and ${b.site}: ${[signature && 'same signature move', ...shared].filter(Boolean).join(', ')}`);
};
if (arg === '--registry') {
  registry.forEach((a, i) => registry.slice(i + 1).forEach((b) => report(a, b)));
} else {
  const site = JSON.parse(readFileSync(arg, 'utf8'));
  const missing = required.filter((k) => !site[k]);
  if (missing.length) { console.error(`Fill in: ${missing.join(', ')}`); process.exit(2); }
  registry.filter((r) => !same(r.site, site.site)).forEach((r) => report(site, r));
}
console.log(failed ? 'Too close to a site already shipped. Change the signature or two shared parts.' : `One of one. Compared with ${registry.length} shipped sites.`);
process.exit(failed ? 1 : 0);
