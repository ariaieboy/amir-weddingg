# AGENTS.md — amir-wedding

Persian (RTL) wedding invitations for **امیرحسین و فاطمه**. Nine complete designs (`design-1` … `design-9`) plus a gallery at the repo root. Plain HTML/CSS/JS, no build step, no CDN, no external requests: fonts and ornaments are bundled inside each design folder.

**Before doing anything, read `HANDOFF.md`.** It has the current state, the design-8/9 build notes, QA instructions and known pitfalls.

## Active task

The user's favourite is **`design-1/`** (cream/gold botanical). Two extra designs were built from it:

- **`design-8/`** («مهر و گل») — the flashy/fantasy version: deep crimson velvet, ornate gold arch, cream paper with floral embossing, wax seal, falling rose petals.
- **`design-9/`** («کاغذ و مهر») — the **real-life** version: the same wedding as physical stationery. Heavy cotton paper, blind embossing (tone-on-tone, bevel read only through shadow/highlight), a stacked deck edge, hot-foil type, an irregular burgundy wax seal, all on velvet.

Both are **built**: six snap pages each, sealed envelope cover, “tap the seal to open”, full-viewport pages that change one at a time on scroll (CSS scroll snap). Both are QA-clean at 320 / 390 / 1280 px and listed at the top of the root gallery (design-9 first, then design-8). `design-8` is committed (`6a15cfe`); **`design-9` is uncommitted** — do not commit or push unless the user asks. See `HANDOFF.md` → “Design-9 — as built” and “Design-8 — as built”.

The moodboard that started design-8 lives at `design-8/_reference/cover-reference.png`; never embed it.

## Rules

- Persian copy, RTL, mobile-first. Keep the invitation content identical to the other designs.
- **No photos at all**, and never a photo of the bride. Every illustration must be CSS or hand-written SVG — that includes the “photo-real” paper, velvet, foil and wax in design-9.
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
node tools/cap.mjs /design-9/ /tmp/design-9.png 390 844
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
