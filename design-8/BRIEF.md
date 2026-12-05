# design-8 — brief

**Working name:** «مهر و گل» (seal & flower) — a bolder, flashier reinterpretation of `design-1`.

Read `../HANDOFF.md` for the full plan, tokens, architecture and QA steps.

## The ask

> I like design-1 the most. But I want it more flashy with more animations and a more bold design. Create another design based on that, like this image — it’s like paper that gets punched with flower design. The website must be full page in mobile and when the user scrolls it changes pages one by one.

Moodboard: `_reference/cover-reference.png` (deep crimson + gold arch + cream paper with floral embossing + wax seal + petals). **Mood only** — do not copy the phone mockup, Hindi text or Ganesha seal.

## Must-haves

- Six full-viewport pages, one per scroll, CSS scroll snap (`scroll-snap-stop: always`).
- A sealed cream envelope/paper cover; tapping the wax seal opens it and moves to the invitation.
- Maroon velvet + gold linework + cream paper + botanical embossing + falling petals.
- Big, bold Gulzar names; Vazirmatn body; **Vazirmatn for all numerals**.
- More motion than design-1: arch draw, petal fall, seal pulse, flap open, name shimmer, date pop, timeline draw, page stagger.
- Mobile-first, fits 320×720 and 390×844; works at 1280 desktop.
- Reduced-motion and no-JS fallbacks.
- Persian RTL, same placeholder content as every other design, no photos.

## Content

Same as the other designs: جمعه ۲۰ آذر ۱۴۰۵ · ۱۷:۰۰ · تالار قصر آیینه، تهران، ولیعصر، نبش کوچه بهار · عقد ۱۷:۰۰ / پذیرایی ۱۸:۳۰ / شام ۲۰:۰۰ / جشن ۲۱:۳۰ · RSVP تا ۵ آذر ۱۴۰۵ · ۰۹۱۲ ۳۴۵ ۶۷۸۹ · amirhossein.fatemeh@gmail.com.

## Status

**Built.** All six pages, the sealed cover, chrome, animations and fallbacks are implemented. QA-clean at 320 / 390 / 1280 px. See `../HANDOFF.md` → “Design-8 — as built” for implementation notes and pitfalls. Work is uncommitted.
