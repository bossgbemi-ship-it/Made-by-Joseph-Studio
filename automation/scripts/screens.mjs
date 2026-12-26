#!/usr/bin/env node
/**
 * Made by Joseph: every screen, from a small phone to a 4K television.
 * Usage: node automation/scripts/screens.mjs <url> [more urls]
 * Saves pictures to ./screens and exits 1 if anything runs off the side or throws an error.
 */
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const urls = process.argv.slice(2);
if (!urls.length) { console.error('Usage: node automation/scripts/screens.mjs <url> [more urls]'); process.exit(1); }
const SIZES = [['small-phone', 320, 568, 1], ['phone', 390, 760, 1], ['large-phone', 430, 932, 1], ['phone-sideways', 844, 390, 1], ['tablet', 820, 1180, 1], ['tablet-sideways', 1180, 820, 1], ['laptop', 1366, 680, 0], ['monitor', 1920, 1080, 0], ['ultrawide', 3440, 1440, 0], ['television', 3840, 2160, 0]];
mkdirSync('screens', { recursive: true });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let bad = 0;
for (const [name, width, height, touch] of SIZES) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: !!touch, isMobile: !!touch });
  for (const [i, url] of urls.entries()) {
    const page = await context.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(1200);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await page.screenshot({ path: `screens/${i + 1}-${name}.png` });
    const notes = [wide > 1 ? `runs ${wide}px off the side` : '', ...errors].filter(Boolean);
    if (notes.length) bad++;
    console.log(`${notes.length ? 'FAIL' : 'ok  '} ${name.padEnd(16)} ${url}${notes.length ? `  ${notes.join('; ')}` : ''}`);
    await page.close();
  }
  await context.close();
}
await browser.close();
console.log(bad ? `${bad} to fix. Pictures are in ./screens` : 'All sizes hold. Now look at the pictures in ./screens');
process.exit(bad ? 1 : 0);
