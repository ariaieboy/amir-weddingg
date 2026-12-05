# AGENTS.md — amir-wedding

Persian (RTL) wedding invitations for **امیرحسین و فاطمه**. Seven complete designs (`design-1` … `design-7`) plus a gallery at the repo root. Plain HTML/CSS/JS, no build step, no CDN, no external requests: fonts and ornaments are bundled inside each design folder.

**Before doing anything, read `HANDOFF.md`.** It has the current state, the active design-8 brief, QA instructions and known pitfalls.

## Active task

The user's favourite is **`design-1/`** (cream/gold botanical). They asked for a new **`design-8/`** that keeps that spirit but is bolder, flashier and more animated, inspired by:

`design-8/_reference/cover-reference.png`

Deep crimson velvet + ornate gold arch + cream paper with floral embossing + wax seal + falling rose petals. The site must be **full-viewport on mobile and change pages one at a time on scroll** (CSS scroll snap), with a “tap the seal to open” cover.

`design-8/` is now **built** («مهر و گل»): six snap pages, sealed envelope cover, gold arch, petals. It is QA-clean at 320 / 390 / 1280 px and listed first in the root gallery. The work is **uncommitted**; do not commit or push unless the user asks. See `HANDOFF.md` → “Design-8 — as built”.

## Rules

- Persian copy, RTL, mobile-first. Keep the invitation content identical to the other designs.
- **No photos at all**, and never a photo of the bride. Every illustration must be CSS or hand-written SVG.
- Each design is self-contained: relative paths, local `woff2` fonts, no external asset requests.
- Placeholder data lives in the HTML: date **جمعه ۲۰ آذر ۱۴۰۵** (11 Dec 2026), **۱۷:۰۰**, **تالار قصر آیینه، تهران، ولیعصر، نبش کوچه بهار**, phone **۰۹۱۲ ۳۴۵ ۶۷۸۹**, email **amirhossein.fatemeh@gmail.com**, RSVP by **۵ آذر ۱۴۰۵**.
- Do not modify `design-1` unless the user asks; it is their reference.
- The reference screenshot contains a phone mockup, Hindi text and a Ganesha seal. Use it as **mood only** — do not copy those elements into the invitation.
- **Do not commit or push unless the user asks.**

## Preview

```bash
cd ~/code/amir-wedding
python3 -m http.server 8787
# gallery:   http://localhost:8787/
# design-1:  http://localhost:8787/design-1/
```

## QA

`tools/` has Playwright scripts that check every design at 320 / 390 / 1280 px:

```bash
node tools/qa.mjs          # overflow, console errors, broken assets, reveals
node tools/cap.mjs /design-8/ /tmp/design-8.png 390 844
node tools/cap.mjs /design-8/ /tmp/cover.png 390 844 '.page--cover'
```

They auto-discover `design-*` folders. See `tools/README.md` for browser-library setup.

## Where things are

- `index.html`, `assets/gallery.css` — gallery/picker
- `design-N/index.html` — all copy for that design
- `design-N/assets/styles.css` — layout, palette, type
- `design-N/assets/main.js` — interactions/reveals
- `design-N/assets/fonts.css` + `fonts/` — self-hosted subsets
- `README.md` — user-facing docs and placeholder table
- `HANDOFF.md` — detailed continuation notes
