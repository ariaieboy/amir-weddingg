import path from 'node:path';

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

const [, , route = '/design-8/', out = '/tmp/shot.png', width = '390', height = '844', selector = ''] = process.argv;
const exe = process.env.CHROME || path.join(process.env.HOME || '', '.cache/ms-playwright/chromium-1148/chrome-linux/chrome');
const base = process.env.BASE_URL || 'http://localhost:8787';

const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const page = await browser.newPage({
  viewport: { width: Number(width), height: Number(height) },
  deviceScaleFactor: 2,
});
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(base + route, { waitUntil: 'networkidle' });
await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });

if (await page.evaluate(() => !!document.querySelector('[data-deck].is-locked'))) {
  const opener = page.locator('[data-open]').first();
  if (await opener.count()) {
    await opener.click();
    await page.waitForTimeout(1500);
  }
}

const files = [];

if (selector) {
  await page.locator(selector).first().screenshot({ path: out });
  files.push(out);
} else if (await page.locator('[data-deck] .page').count()) {
  // Snap deck: capture one viewport-sized image per page.
  const pages = page.locator('[data-deck] .page');
  const count = await pages.count();
  for (let i = 0; i < count; i++) {
    await pages.nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    const file = out.replace(/\.png$/i, `-${i + 1}.png`);
    await pages.nth(i).screenshot({ path: file });
    files.push(file);
  }
} else {
  await page.screenshot({ path: out, fullPage: true });
  files.push(out);
}

const meta = await page.evaluate(() => ({
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  unrevealed: document.querySelectorAll('[data-reveal]:not(.is-in)').length,
  font: getComputedStyle(document.querySelector('h1, h2') || document.body).fontFamily,
}));

console.log(JSON.stringify({ files, ...meta, errors }, null, 1));
await browser.close();
