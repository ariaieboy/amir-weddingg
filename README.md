# کارت عروسی امیرحسین و فاطمه

Nine independent, single-page Persian (RTL) wedding invitations. Plain HTML, CSS and a few lines of JavaScript — no build step, no dependencies, no external requests: fonts and ornaments are bundled inside each folder.

Open **`index.html`** in the project root to see all of them side by side and pick one.

## Designs

| Folder | Name | Palette | Character |
| --- | --- | --- | --- |
| `design-9/` | کاغذ و مهر | velvet · gold · cotton paper | the physical suite: blind-embossed cream card stock, stacked deck edge, foil type, irregular wax seal, sealed envelope cover, six snap pages |
| `design-8/` | مهر و گل | crimson · gold · cream | velvet and wax: ornate gold arch, embossed envelope with a tap-to-open seal, falling petals, six full-screen pages that snap one at a time |
| `design-7/` | شیشه | near-black · violet · cyan · pink | modern glass: aurora light, blurred glass panels, gradient type, spotlight follow, live countdown, scroll-linked timeline |
| `design-1/` | گیاه‌شناسی | cream · gold · brown | the first version: botanical line art, wreath, Hafez verse, classic and quiet |
| `design-2/` | شب مخملی | ink-plum · gold · cream | dark and formal: starfield, mihrab arch around the names, diamond timeline |
| `design-3/` | روزنامه | paper · ink · vermillion | editorial print: giant type, hairline grid, date stamp, vertical spine on desktop |
| `design-4/` | گلیم | terracotta · indigo · saffron | folk textile: woven bands, kilim medallion, Lalezar display type, postcard + ticket |
| `design-5/` | نئون | lime · black · safety orange | brutalist poster: 900-weight type, marquee strip, live countdown, sticky RSVP dock |
| `design-6/` | دهه هفتاد | rust · mustard · olive | retro 70s: arched poster, sunburst rays, date seal, perforated ticket stub |

## Preview locally

```bash
python3 -m http.server 8080
# gallery:  http://localhost:8080/
# a single design: http://localhost:8080/design-7/
```

Opening `<folder>/index.html` directly in a browser also works — all paths are relative.

## Same content, different clothes

Every design carries the same invitation text, so switching designs never loses information:

| What | Placeholder used |
| --- | --- |
| Couple | امیرحسین و فاطمه |
| Date | جمعه ۲۰ آذر ۱۴۰۵ (11 December 2026) |
| Time | ساعت ۱۷:۰۰ |
| Venue | تالار قصر آیینه، تهران، ولیعصر، نبش کوچه بهار |
| Timeline | ۱۷:۰۰ عقد · ۱۸:۳۰ پذیرایی · ۲۰:۰۰ شام · ۲۱:۳۰ جشن |
| RSVP deadline | ۵ آذر ۱۴۰۵ |
| Phone | ۰۹۱۲ ۳۴۵ ۶۷۸۹ |
| Email | amirhossein.fatemeh@gmail.com |

## Things to change — every design

| What | Where |
| --- | --- |
| Names, date, venue, timeline, RSVP text | `index.html` of that design (plain markup, no templating) |
| Phone / email / WhatsApp | the `tel:`, `mailto:` and `wa.me/989123456789?...` links in the RSVP section |
| Map button | the `google.com/maps/search/?api=1&query=...` link in the venue section |
| Countdown target (design-5 and design-7) | `design-5/assets/main.js` and `design-7/assets/main.js` → `Date.UTC(2026, 11, 11, 13, 30, 0)` (17:00 Tehran time) |
| Colours, spacing, type scale | the `:root` block at the top of `assets/styles.css` |

If you change the date, the only places that need recalculating are the two countdown timestamps (design-5 and design-7).

## Structure

```
index.html                  gallery / picker (this is what you open first)
assets/gallery.css          gallery styles
assets/fonts.css            Vazirmatn for the gallery only

design-N/index.html         all the copy for that design
design-N/assets/styles.css  layout, palette, type
design-N/assets/main.js     reveal-on-scroll (design-5 and design-7 also run the countdown)
design-N/assets/fonts.css   @font-face declarations
design-N/assets/fonts/*     woff2 subsets, self-hosted
design-N/assets/*.svg       ornaments (design-1, design-4, design-8, design-9)
```

Folders are fully self-contained: copy any `design-N/` to a new folder to start from it.

## Notes

- Typography: **Vazirmatn** for body text everywhere, plus one display face per design — Gulzar (design-1, design-8 and design-9), Amiri (design-2), Markazi Text (design-3), Lalezar (design-4), Space Mono (design-5), Marhey (design-6), Sora (design-7, Latin and labels). All subsets are local, so the pages work offline.
- No photos of the bride, and no photos at all: every illustration is CSS or hand-written SVG. design-9's paper, velvet, foil and wax are built entirely from gradients, `clip-path`, filters and a data-URI noise tile.
- Scroll reveals respect `prefers-reduced-motion`; with JavaScript disabled all content is simply visible.
- Buttons that need it are real links (`tel:`, `mailto:`, WhatsApp, Google Maps) and open in a new tab where appropriate.
