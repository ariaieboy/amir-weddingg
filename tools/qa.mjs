import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const moduleId = process.env.PLAYWRIGHT_MODULE || 'playwright-core';
let chromium;
try {
  ({ chromium } = await import(moduleId));
} catch {
  console.error(
    `Cannot load "${moduleId}".\n` +
    'Install it with:  cd tools && npm install\n' +
    'or set PLAYWRIGHT_MODULE=/absolute/path/to/playwright-core/index.mjs'
  );
  process.exit(1);
}

const exe = process.env.CHROME || path.join(process.env.HOME || '', '.cache/ms-playwright/chromium-1148/chrome-linux/chrome');
const base = process.env.BASE_URL || 'http://localhost:8787';
const widths = (process.env.WIDTHS || '320,390,1280').split(',').map(Number);

const designs = fs.readdirSync(root)
  .filter((name) => /^design-\d+$/.test(name) && fs.existsSync(path.join(root, name, 'index.html')))
  .sort((a, b) => parseInt(a.slice(7), 10) - parseInt(b.slice(7), 10));
const routes = ['/', ...designs.map((d) => `/${d}/`)];

const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const results = [];

for (const route of routes) {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    const bad = [];
    const errors = [];

    page.on('response', (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`); });
    page.on('requestfailed', (r) => bad.push(`FAILED ${r.url()}`));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));

    await page.goto(base + route, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });

    // Design-8 style covers lock the deck until the seal is pressed.
    if (await page.evaluate(() => !!document.querySelector('[data-deck].is-locked'))) {
      const opener = page.locator('[data-open]').first();
      if (await opener.count()) {
        await opener.click();
        await page.waitForTimeout(1500);
      }
    }

    await page.evaluate(async () => {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const deck = document.querySelector('[data-deck]');
      const scroller = deck || null;
      const max = deck
        ? deck.scrollHeight - deck.clientHeight
        : document.documentElement.scrollHeight - innerHeight;
      const step = Math.max(220, (deck ? deck.clientHeight : innerHeight) * 0.6);

      for (let y = 0; y <= max; y += step) {
        if (scroller) scroller.scrollTo({ top: y, behavior: 'instant' });
        else window.scrollTo({ top: y, behavior: 'instant' });
        await wait(80);
      }
      if (scroller) scroller.scrollTo({ top: 0, behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(500);

    const meta = await page.evaluate(() => {
      const deck = document.querySelector('[data-deck]');
      const docOverflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const deckOverflow = deck ? deck.scrollWidth - deck.clientWidth : 0;
      const small = [...document.querySelectorAll('a,button')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.height < 28 || r.width < 28);
      }).length;

      return {
        overflow: docOverflow,
        deckOverflow,
        unrevealed: document.querySelectorAll('[data-reveal]:not(.is-in)').length,
        brokenImages: [...document.images]
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src')),
        smallTapTargets: small,
        pages: deck ? deck.querySelectorAll('.page').length : 0,
      };
    });

    results.push({ route, width, ...meta, bad, errors });
    await page.close();
  }
}

const failures = results.filter((r) =>
  r.overflow > 0 || r.deckOverflow > 0 || r.unrevealed > 0 ||
  r.brokenImages.length > 0 || r.bad.length > 0 || r.errors.length > 0
);

console.log(JSON.stringify(failures, null, 1));
console.log(
  `checked ${results.length} states` +
  `\noverflow: ${results.filter((r) => r.overflow > 0 || r.deckOverflow > 0).length}` +
  `\nunrevealed: ${results.filter((r) => r.unrevealed > 0).length}` +
  `\nrequest/console errors: ${results.filter((r) => r.bad.length || r.errors.length).length}`
);
console.log('small tap targets (<28px, informational):',
  results.map((r) => `${r.route}@${r.width}=${r.smallTapTargets}`).join(' '));

await browser.close();
process.exitCode = failures.length ? 1 : 0;
