# tools — local QA helpers

Not part of the website. The invitation pages never import anything from here.

## Setup

Requires Node 20+ and Chromium. On this machine Chromium is already at:

```
~/.cache/ms-playwright/chromium-1148/chrome-linux/chrome
```

Install the Playwright API (headless only, no browser download):

```bash
cd tools
npm install
```

If Chromium is somewhere else, set `CHROME=/path/to/chrome`. If `playwright-core` is installed outside `tools/`, set `PLAYWRIGHT_MODULE=/abs/path/to/playwright-core/index.mjs`.

### Missing shared libraries

Chromium may fail with exit code 127 if `libnss3` / `libnspr4` are missing. Without root:

```bash
mkdir -p /tmp/opencode/debs /tmp/opencode/syslibs
cd /tmp/opencode/debs
apt-get download libnss3 libnspr4
for f in *.deb; do dpkg-deb -x "$f" /tmp/opencode/syslibs; done
export LD_LIBRARY_PATH=/tmp/opencode/syslibs/usr/lib/x86_64-linux-gnu
```

## Serve

```bash
cd ..            # repo root
python3 -m http.server 8787
```

## QA

```bash
node tools/qa.mjs
```

Auto-discovers `/` and every `design-*` folder with an `index.html`, then checks each at 320, 390 and 1280 px. Reports horizontal overflow (window and snap deck), unrevealed `[data-reveal]`, broken images, failed requests, console errors and (informationally) tap targets under 28 px.

- Scrolls `[data-deck]` when present, otherwise the window.
- If a deck is locked (design-8 cover), clicks `[data-open]` and waits before scrolling.
- Exits non-zero on real failures.

Environment overrides: `BASE_URL`, `WIDTHS=320,390,1280`, `CHROME`, `PLAYWRIGHT_MODULE`.

## Screenshots

```bash
node tools/cap.mjs <route> <out.png> <width> <height> [selector]
```

Examples:

```bash
node tools/cap.mjs /design-1/ /tmp/d1.png 390 844
node tools/cap.mjs /design-8/ /tmp/d8.png 390 844
node tools/cap.mjs /design-8/ /tmp/d8-cover.png 390 844 '.page--cover'
node tools/cap.mjs /design-8/ /tmp/d8-invite.png 390 844 '.page--invite'
```

- With no selector and a snap deck, writes one image per page: `<out>-1.png`, `<out>-2.png`, …
- With a selector, uses a locator screenshot (scrolls the element into view) — best for individual snap pages.
- For normal scrolling designs, captures a full-page screenshot.
