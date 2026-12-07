# design-9 — brief

**Working name:** «کاغذ و مهر» (paper & wax) — the same wedding, given the body of a real printed invitation.

Read `../HANDOFF.md` for the full plan, tokens, architecture and QA steps.

## The ask

> Keep design-8, but make another one that looks like a **real wedding card** — a real-life table-top photograph kind of thing, with **real paper embossing**. Not the illustrated/fantasy style.

So: not a poster, not a website. A suite of heavy cotton-stock stationery photographed on a dark velvet table, and then made to move.

## Must-haves

- Six full-viewport pages, one per scroll, CSS scroll snap (`scroll-snap-stop: always`).
- A sealed cream envelope for the cover; tapping the wax seal opens it and moves to the invitation.
- **Physical material language**, all hand-built in CSS/SVG (no photographs):
  - thick cream cotton paper with fibre grain and soft mottling,
  - **blind embossing** — the florals are the same colour as the paper and read only through their bevel: a shadow on one side, a highlight on the other,
  - a stacked deck-edge (three paper-thickness layers under each card),
  - hot-foil gold gradient on the names and the section title,
  - a burgundy wax seal with an irregular pressed edge,
  - deep crimson velvet backdrop with a directional weave and a soft table light,
  - a faint printed grain over everything so nothing looks vector-flat.
- Mobile-first, fits 320×568 / 320×720 and 390×844; works at 1280 desktop.
- Reduced-motion and no-JS fallbacks.
- Persian RTL, same placeholder content as every other design, no photos.

## Content

Same as the other designs: جمعه ۲۰ آذر ۱۴۰۵ · ۱۷:۰۰ · تالار قصر آیینه، تهران، ولیعصر، نبش کوچه بهار · عقد ۱۷:۰۰ / پذیرایی ۱۸:۳۰ / شام ۲۰:۰۰ / جشن ۲۱:۳۰ · RSVP تا ۵ آذر ۱۴۰۵ · ۰۹۱۲ ۳۴۵ ۶۷۸۹ · amirhossein.fatemeh@gmail.com.

## How the materials are made

| Material | Technique |
| --- | --- |
| Velvet table | layered radial gradients + two `repeating-linear-gradient` weave layers at 101° / 11°, plus a data-URI fractal-noise tile |
| Cotton paper | warm cream gradient + soft white/toast mottling + a multiply noise layer over the whole card |
| Blind emboss | `grayscale → sepia → brightness → contrast` on the line-art SVG so the motif becomes a tone-on-tone ghost, then two offset `drop-shadow`s (dark down-right, light up-left) for the bevel |
| Foil | `background-clip: text` with a 6-stop gold ramp and a slow `background-position` sweep |
| Wax | radial burgundy gradient + `clip-path` polygon for the pressed edge + inner ring + specular blob |
| Deck edge | three stacked `box-shadow` layers under each card (`#eadfc9`, `#dccbae`, `#cbb894`) |

## Status

**Built.** Six pages, sealed cover, chrome, materials and fallbacks are implemented. QA-clean at 320 / 390 / 1280 px (`tools/qa.mjs`: no overflow, no console errors, no broken assets, no sub-28 px tap targets). Work is uncommitted.
