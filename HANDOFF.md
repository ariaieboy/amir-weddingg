# HANDOFF — amir-wedding

Last updated: **2026-12-05**. Branch `main`. `design-8` is built and QA-clean but **not committed** — the working tree has new files under `design-8/` plus edits to the gallery, `README.md` and this file.

## Snapshot

| Item | State |
| --- | --- |
| `design-1` … `design-7` | **Complete**, QA-clean at 320 / 390 / 1280 px |
| `design-8` | **Complete** («مهر و گل»), QA-clean at 320 / 390 / 1280 px; uncommitted |
| Root gallery (`index.html` + `assets/gallery.css`) | Complete, lists all 8 designs, design-8 first with a wax-seal thumbnail |
| `README.md` | Updated with all 8 designs, placeholder table, countdown notes |
| Git | Last commit `50020f8` (handoff docs). All design-8 work is local only. |

`design-8` (“مهر و گل”) is the newest completed design: crimson velvet, gold arch, embossed cream envelope with a tap-to-open wax seal, petals, six snap pages. The user still prefers **`design-1`**.

## The new request

> “I like design-1 the most. But I want it more flashy with more animations and a more bold design. Create another design based on that, like this image — it’s like paper that gets punched with flower design. The website must be full page in mobile and when the user scrolls it changes pages one by one.”

Reference (copied into the repo so it survives a machine change):

`design-8/_reference/cover-reference.png`

What the reference gives us:

- deep **crimson/maroon velvet** background with a subtle damask texture
- an ornate **gold ogee/arch frame** and gold corner filigree
- a **cream paper card** with embossed floral corners and a soft paper grain
- a **wax seal** at the centre and a “tap to reveal” hint
- **falling rose petals**
- a formal, ceremonial, “letter” feeling

What to **ignore** from the reference: the phone mockup, the Hindi text, and the Ganesha seal. This is a Persian wedding — use a floral monogram / wax seal instead. Use the image strictly as a moodboard; never embed it in the page.

## Design-8 brief

A bolder, more theatrical child of `design-1`: cream + gold + botanical, but set on deep maroon, with much larger type, richer gold linework, petals, a wax-sealed envelope cover, and one full-screen page per scroll.

### Pages (6, one viewport each)

1. **Cover** — maroon velvet, gold arch, cream paper envelope card with embossed floral corners, wax seal monogram «ا · ف», “برای باز کردن، مهر را لمس کنید”, petals. Tapping the seal opens the flap and auto-advances to page 2.
2. **Invitation** — giant Gulzar names, «با همراهی خانوادههایمان / شما را به جشن عروسمان دعوت میکنیم», gold divider, sprigs, date line.
3. **Date & venue** — huge **۲۰**, «آذر ۱۴۰۵», جمعه, ۱۷:۰۰, «تالار قصر آیینه» + address, gold-framed, map button.
4. **Program** — 4 items on a gold line: ۱۷:۰۰ عقد · ۱۸:۳۰ پذیرایی · ۲۰:۰۰ شام · ۲۱:۳۰ جشن, icons (rings, glass, dinner, music), line-draw animation.
5. **Poem** — Hafez on maroon with gold ornament:
   «مژده ای دل که مسیحا نفسی میآید / که ز انفاس خوشش بوی کسی میآید» — حافظ
6. **RSVP** — wax-seal motif, WhatsApp button, phone, email, deadline «۵ آذر ۱۴۰۵», closing line, map link.

Fixed chrome across pages: monogram «ا · ف» top-right, vertical page dots (left on desktop, bottom-centre on mobile), page counter «۰۲ / ۰۶», and a small “بالا بکشید” cue on the cover/invitation.

### Visual tokens

```css
--maroon-900:#3a0711;
--maroon-800:#4c0b18;
--maroon-700:#5d1020;   /* main velvet */
--maroon-600:#721528;
--gold:#d4af6a;
--gold-2:#f0d9a8;
--gold-3:#a97c3c;
--cream:#f8f0df;
--cream-2:#efe3cd;
--ink:#3b2a1e;
--muted:#8a6b52;
--rose:#c94b5c;
```

- Display: **Gulzar** (copy from `design-1/assets/fonts/`).
- Body/UI: **Vazirmatn** variable.
- **Use Vazirmatn for all Persian numerals** — Gulzar's digits are unreliable (same lesson as Marhey in design-6).
- Avoid letter-spacing on Persian words; if a tracked label is needed, keep it ≤ `.06em`.
- Names: `clamp(2.9rem, 15vw, 6.2rem)`, Gulzar, cream with a gold sheen.
- Paper: layered cream gradients + a very faint noise/grain (data-URI SVG), double gold hairline inset, scalloped/lace edge optional.

### Motion list (the “flashy” part)

- Falling petals: 12–18 absolutely-positioned CSS/SVG petals with randomised `--x`, `--delay`, `--dur`, drifting and rotating; disabled under `prefers-reduced-motion`.
- Gold arch drawn on page activation (`stroke-dasharray`/`stroke-dashoffset`).
- Cover: seal pulse ring → tap → flap rotates open (`rotateX`), seal halves split/fade, card lifts, petals burst, auto-scroll to page 2.
- Names: per-line mask/translate reveal, slow gold shimmer sweeping the gradient.
- Date: big number scales in with a soft overshoot.
- Program: vertical gold line grows; rows stagger; icons pop.
- Page change: page content staggers in, corner florals fade, arch re-draws; optionally replay when re-entering.
- Dots fill with gold; a thin progress line connects them.
- Desktop-only pointer parallax on the petals/ornaments (skip on touch).
- Everything respects `prefers-reduced-motion`; with JS disabled all six pages remain readable.

### Architecture — full-screen, one page per scroll

Use a dedicated scroll container so mobile behaves like an app and the address bar does not resize the pages:

```css
body { overflow: hidden; }
.deck {
  height: 100svh;            /* fallback: 100vh */
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  overscroll-behavior-y: contain;
  scrollbar-width: none;
}
.deck::-webkit-scrollbar { display: none; }
.page {
  height: 100svh;
  scroll-snap-align: start;
  scroll-snap-stop: always;   /* one page per flick */
  overflow: hidden;
  position: relative;
}
```

- Lock the deck until the seal is tapped: `.js .deck { overflow: hidden; }`, remove `is-locked` after the opening animation.
- Scroll to page 2 with `deck.scrollTo({ top: deck.clientHeight, behavior: 'smooth' })` after ~900 ms.
- Track the active page with an `IntersectionObserver` whose `root` is the deck, or on `scroll` compute `Math.round(deck.scrollTop / deck.clientHeight)`. Update dots/counter and toggle `.is-active`.
- Dots should be real `<button>`s with `aria-label`; click → `deck.scrollTo`. Do not rely on `href="#id"` inside a nested scroller.
- On short screens (320×568 / 320×720) content must fit: use `clamp()` everywhere and add `@media (max-height: 700px)` reductions. Test page 4 (program) and page 6 (RSVP) first — they are the tightest.
- `100svh` everywhere; never `100vh` alone.
- No-JS: do not lock; cover seal is inert but the invitation pages are all visible and scrollable. Add a `<noscript>` hint if useful.
- Reduced motion: disable petals/parallax/auto-smooth, but keep snap and page changes instant.

### Assets to create / reuse

Create in `design-8/assets/`:

- `arch.svg` — gold ogee/mughal arch linework, transparent, viewBox ~`0 0 600 900`.
- `corner-rose.svg` — cream embossed floral corner cluster (4 rotated copies on the paper).
- `seal.svg` — burgundy wax seal with irregular edge + monogram space; CSS filter for texture.
- `petal.svg` — one petal path, recoloured per petal.
- `divider.svg`, `sprig.svg`, `spray.svg` — copy from `design-1/assets/` (gold/cream, compatible) and adjust with CSS filters if needed.
- `pattern-emboss.svg` — optional faint cream floral pattern for the paper.

Copy from `design-1/assets/fonts/`: `gulzar-400-arabic.woff2`, `gulzar-400-latin.woff2`, `vazirmatn-var-arabic.woff2`, `vazirmatn-var-latin.woff2`, and adapt `fonts.css`.

### Content (same placeholders as every design)

- Couple: **امیرحسین و فاطمه**
- Date: **جمعه ۲۰ آذر ۱۴۰۵** (11 Dec 2026)
- Time: **۱۷:۰۰**
- Venue: **تالار قصر آیینه، تهران، ولیعصر، نبش کوچه بهار**
- Program: **۱۷:۰۰ عقد · ۱۸:۳۰ پذیرایی · ۲۰:۰۰ شام · ۲۱:۳۰ جشن**
- RSVP deadline: **۵ آذر ۱۴۰۵**
- Phone: **۰۹۱۲ ۳۴۵ ۶۷۸۹** → `tel:+989123456789`
- Email: **amirhossein.fatemeh@gmail.com**
- WhatsApp: `https://wa.me/989123456789?text=...` (copy the encoded message from `design-1/index.html`)
- Map: `https://www.google.com/maps/search/?api=1&query=تهران+تالار+قصر+آیین`

## Design-8 — as built

Everything in the brief above is implemented. Details worth knowing before editing:

- **Files:** `design-8/index.html`, `design-8/assets/styles.css`, `design-8/assets/main.js`, plus `arch.svg`, `flourish.svg`, and the design-1 copies (`divider.svg`, `sprig.svg`, `spray.svg`, fonts).
- **Deck:** `.deck` is the nested scroller (`100svh`, `scroll-snap-type: y mandatory`); each `.page` is `100svh` with `scroll-snap-stop: always`. The deck starts with `is-locked` and `body.at-cover`; tapping `[data-open]` runs the flap/seal animation, scrolls to page 2 after **780 ms**, and clears the lock and `is-opening` at **1850 ms**. The seal is a real `<button>` and the flap/card reset correctly when returning to page 1.
- **Cover:** cream envelope with a V flap (`clip-path`), embossed floral data-URI pattern, gold arch SVG behind it, wax seal at the flap point with an «ا · ف» monogram. The flap uses `backface-visibility: hidden` so it vanishes past 90° instead of sticking above the envelope. Flap height and seal `top` are both **58%** — keep them in sync.
- **Chrome:** fixed monogram, page counter (`۰۲ / ۰۶`), vertical pager and a “بالا بکشید” cue. Pager buttons are 20×20 px hit areas with a 6 px dot drawn via `::before` (passes the tap-target check); the active dot grows to 18 px. Native `href="#id"` is not used — `data-goto` + JS `scrollTo`.
- **Reveals:** `body.anim .rise` starts hidden; `.page.is-live` is added **once** per page and never removed, so content does not flash out when leaving. Page 2 onward is revealed on first activation; `prefers-reduced-motion` shows everything and disables petals.
- **Petals:** 12 on phones / 18 on desktop, CSS-only, behind the content (`z-index: 1`), `transform`/`opacity` only; calmer opacity on cream pages.
- **Program page:** the list is `width: max-content` with `grid-template-columns: 52px minmax(0, max-content)` so the time column hugs the text instead of stretching across the sheet.
- **No-JS:** the deck is not locked (the lock class is added by JS), the seal button is inert, and all six pages remain visible and scrollable.
- **Gallery:** design-8 is the first card, with `.thumb--seal` (maroon + gold arch + cream card + wax monogram). Ordinals are ۰۱–۰۸.

## Suggested order of work

1. ~~Copy fonts + `fonts.css`; scaffold `design-8/index.html`, `styles.css`, `main.js`.~~
2. ~~Build the snap deck + fixed chrome (dots, counter, monogram) with placeholder pages.~~
3. ~~Build the cover: paper card, embossed corners, arch, seal, petals, open animation + scroll lock.~~
4. ~~Fill pages 2–6 with real copy; tune type scale so each fits `100svh` at 320×720 and 390×844.~~
5. ~~Add page activation animations (arch draw, stagger, shimmer, timeline line).~~
6. ~~QA at 320 / 390 / 1280; verify open flow, dots, keyboard, reduced motion, no-JS.~~
7. ~~Add the card to the root gallery (8th entry) and update `README.md` + this handoff.~~
8. **Remaining:** ask the user whether to commit/push. Do not commit unprompted.

## QA harness

`tools/qa.mjs` checks every `design-*` folder at 320 / 390 / 1280:

```bash
python3 -m http.server 8787          # from repo root
node tools/qa.mjs
```

It reports horizontal overflow, unrevealed `[data-reveal]`, broken images, failed requests, console errors and sub-28px tap targets. It scrolls the deck when `[data-deck]` exists, otherwise the window.

Screenshots:

```bash
node tools/cap.mjs /design-8/ /tmp/d8-mobile.png 390 844
node tools/cap.mjs /design-8/ /tmp/d8-cover.png 390 844 '.page--cover'
node tools/cap.mjs /design-8/ /tmp/d8-desktop.png 1280 900
```

`cap.mjs` accepts `<route> <out> <w> <h> [selector]`; the selector form uses a locator screenshot, which scrolls the element into view — ideal for individual snap pages.

### Browser setup (environment-specific)

Chromium is at `~/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`. On this machine it needs `libnss3`/`libnspr4`, which were fetched without root:

```bash
cd /tmp/opencode/debs
apt-get download libnss3 libnspr4
for f in *.deb; do dpkg-deb -x "$f" /tmp/opencode/syslibs; done
export LD_LIBRARY_PATH=/tmp/opencode/syslibs/usr/lib/x86_64-linux-gnu
```

`playwright-core` was installed at `/tmp/opencode/pw/node_modules` (ephemeral). If it is gone:

```bash
cd tools && npm install playwright-core
```

The scripts import `playwright-core` by default; set `PLAYWRIGHT_MODULE` to an absolute `index.mjs` path if it lives elsewhere. Set `CHROME` to override the executable path.

## Known pitfalls

- **Nested scroller + anchors:** `href="#id"` is unreliable inside `.deck`; use JS `scrollTo`.
- **Fast programmatic scrolling** can skip IntersectionObserver reveals. `design-7` solved this with a scroll-time `reveal()` check (`getBoundingClientRect().top < innerHeight * .94`) instead of IO. Reuse that approach for `[data-reveal]`; use IO only for active-page state.
- **Scroll-snap + programmatic scroll:** after `scrollTo`, the snap engine may settle; wait for `scrollend` or ~600 ms before reading the active index.
- **iOS address bar:** `.deck` with `height: 100svh` avoids layout jumps; test with browser chrome collapsed/expanded.
- **Persian letter-spacing:** visually breaks joins. Keep tracking on Latin labels only.
- **Gulzar numerals:** use Vazirmatn for dates/times; only use Gulzar for words.
- **Performance:** limit `filter: blur()`/`backdrop-filter` on large fixed layers; petals should be `transform`/`opacity` only.
- **No photos, no bride, no Ganesha, no Hindi.**
- **Flap mirroring:** `.envelope__flap` needs `backface-visibility: hidden` (and `-webkit-` prefix) or the open flap sticks up above the envelope.
- **Seal alignment:** the seal sits on the flap point; changing the flap height means changing the seal's `top` to match. Currently both are 58%.
- **Tiny pager dots:** give the `<button>` a real hit area and draw the visual dot with `::before`, otherwise `tools/qa.mjs` reports sub-28 px tap targets.
- **Re-reveal flash:** adding/removing `.is-live` on every page change makes content vanish while the page slides away. Add it once and keep it.
- **Program grid:** a `1fr` body column stretches rows to the sheet width and leaves a big gap before the time; use `max-content` + `minmax(0, max-content)`.
- **Petals over copy:** keep the fixed petal layer below the deck (`z-index: 1`) so text is never obscured.

## Resuming at home

```bash
git pull
cd ~/code/amir-wedding
python3 -m http.server 8787
```

Then: read `AGENTS.md` and this file and open `design-8/` (the gallery card is first). All eight designs are finished; the only open item is asking the user whether to commit and push the design-8 work.
