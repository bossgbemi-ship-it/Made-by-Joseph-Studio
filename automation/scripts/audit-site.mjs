#!/usr/bin/env node
/**
 * Made by Joseph — Automated Browser, Multi-Page & Anti-Slop Verification Gate
 * Usage: node automation/scripts/audit-site.mjs <url>
 */

import { chromium } from 'playwright';

const targetUrl = process.argv[2];
if (!targetUrl) {
  console.error('Usage: node automation/scripts/audit-site.mjs <url>');
  process.exit(1);
}

const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'desktop', width: 1440, height: 900 },
];

const failures = [];
const warnings = [];

const browser = await chromium.launch();

try {
  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();

    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    const response = await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30000 });
    if (!response || response.status() >= 400) {
      failures.push(`[${vp.name}] HTTP status ${response ? response.status() : 'NO_RESPONSE'} for ${targetUrl}`);
    }

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    if (overflow) {
      failures.push(`[${vp.name}] CRITICAL: Horizontal overflow detected at ${vp.width}px width.`);
    }

    const scrollRatio = await page.evaluate(() => {
      return +(document.documentElement.scrollHeight / window.innerHeight).toFixed(2);
    });
    if (vp.name === 'desktop' && scrollRatio > 4.2) {
      warnings.push(`[desktop] Long-scroll alert: page height is ${scrollRatio}x viewport height. Split into dedicated multi-page routes or interactive tabs.`);
    }

    const controlIssues = await page.evaluate(() => {
      const issues = [];
      document.querySelectorAll('a').forEach((a) => {
        const href = a.getAttribute('href');
        if (!href || href.trim() === '#' || href.trim().toLowerCase().startsWith('javascript:')) {
          issues.push(`Dead link found: "${(a.textContent || '').trim().slice(0, 40)}" (href="${href}")`);
        }
      });
      document.querySelectorAll('button').forEach((btn) => {
        const label = (btn.textContent || '').trim() || btn.getAttribute('aria-label') || '';
        if (!label) {
          issues.push('Unlabelled <button> with no text or aria-label.');
        }
      });
      return issues;
    });
    controlIssues.forEach((issue) => failures.push(`[${vp.name}] ${issue}`));

    const imageIssues = await page.evaluate(() => {
      const issues = [];
      document.querySelectorAll('img').forEach((img) => {
        if (!img.hasAttribute('alt')) {
          issues.push(`Image missing alt attribute: ${img.src.slice(0, 60)}`);
        }
        if (img.complete && img.naturalWidth === 0) {
          issues.push(`Broken image failed to load: ${img.src.slice(0, 60)}`);
        }
      });
      return issues;
    });
    imageIssues.forEach((issue) => failures.push(`[${vp.name}] ${issue}`));

    const copyCheck = await page.evaluate(() => {
      const text = document.body.innerText;
      const hasLorem = /lorem ipsum/i.test(text);
      const slopMatches = text.match(/\b(unleash the power|elevate your digital|cutting-edge solution|seamless experience)\b/gi) || [];
      return { hasLorem, slopMatches };
    });
    if (copyCheck.hasLorem) {
      failures.push(`[${vp.name}] CRITICAL: "Lorem ipsum" placeholder copy detected.`);
    }
    if (copyCheck.slopMatches.length) {
      warnings.push(`[${vp.name}] AI-cliché phrases detected: ${[...new Set(copyCheck.slopMatches)].join(', ')}`);
    }

    consoleErrors.forEach((err) => failures.push(`[${vp.name}] Console/Page Error: ${err}`));

    if (vp.name === 'desktop') {
      const seo = await page.evaluate(() => ({
        title: document.title.trim(),
        description: document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '',
        h1Count: document.querySelectorAll('h1').length,
      }));
      if (!seo.title) failures.push('[desktop] Missing <title> tag.');
      if (!seo.description) warnings.push('[desktop] Missing meta description.');
      if (seo.h1Count !== 1) warnings.push(`[desktop] Expected exactly 1 <h1>, found ${seo.h1Count}.`);
    }

    await context.close();
  }
} finally {
  await browser.close();
}

console.log('\n=== MADE BY JOSEPH — STUDIO QA REPORT ===');
console.log(`Target: ${targetUrl}`);
console.log(`Failures: ${failures.length} | Warnings: ${warnings.length}`);

if (warnings.length) {
  console.log('\nWarnings:');
  warnings.forEach((w) => console.log(`  - ${w}`));
}

if (failures.length) {
  console.log('\nFailures:');
  failures.forEach((f) => console.log(`  - ${f}`));
  process.exit(1);
}

console.log('\nSTATUS: PASSED ALL AUTOMATED CHECKS');
