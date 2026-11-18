# کارت عروسی امیرحسین و فاطمه

Single-page, mobile-first Persian (RTL) wedding invitations. Plain HTML, CSS and a few lines of JavaScript — no build step, no dependencies, no external requests (fonts and botanical artwork are bundled locally).

## Designs

Each design lives in its own folder so several versions can be compared side by side.

| Folder | Design |
| --- | --- |
| `design-1/` | Cream & gold botanical — wreath hero, timeline, Hafez verse, branch-wreath contact |

## Preview locally

```bash
python3 -m http.server 8080
# then open http://localhost:8080/design-1/
```

Or just open `design-1/index.html` in a browser.

## Sections — design-1

1. **Hero** — gold floral wreath with the couple's names and the date
2. **Invitation** — invite line, date block, directions button, venue
3. **Wedding day** — timeline of the evening (عقد، پذیرایی، شام، جشن)
4. **Poem** — a Hafez verse on a dark-brown band
5. **Contact** — branch-wreath frame, phone, email, RSVP via WhatsApp, directions

## Structure

```
design-1/index.html              همه‌ی محتوا
design-1/assets/styles.css       استایل‌ها (موبایل اول، RTL)
design-1/assets/fonts.css        @font-face برای فونت‌های محلی
design-1/assets/fonts/*.woff2    Gulzar (نستعلیق) + Vazirmatn (متن)
design-1/assets/main.js          انیمیشن ظاهر شدن با اسکرول
design-1/assets/wreath-gold.svg  حلقه‌ی گلِ هدر
design-1/assets/branch-wreath.svg حلقه‌ی شاخه‌ی بخش تماس
design-1/assets/sprig.svg        شاخه‌ی کوچک
design-1/assets/spray.svg        گل‌آرایی پایانی
design-1/assets/divider.svg      جداکننده‌ی طلایی
```

All asset paths in `index.html` are relative, so a design folder is fully self-contained — copy `design-1/` to `design-2/` to start a variant.

## Things to change — design-1

| What | Where |
| --- | --- |
| Names | `design-1/index.html` → `.hero__names` |
| Date & time | `.date` block and `.hero__date` |
| Venue + map links | `.venue` and the two `google.com/maps` links |
| Timeline | `.timeline` list items |
| Phone / email / WhatsApp | `.contact` section (`tel:`, `mailto:`, `wa.me`) |
| RSVP deadline | `.rsvp__lead` |
| Poetry | `.poem` section |
| Colors, type scale | `:root` block in `design-1/assets/styles.css` |

## Notes

- Typography: **Gulzar** (Nastaliq, for names and script headings) and **Vazirmatn** (body), self-hosted in `design-1/assets/fonts/` so the page works offline and without Google Fonts.
- There is no photo gallery section yet — it can be added between the poem and contact sections once you have pictures.
- Scroll animations respect `prefers-reduced-motion`, and all content is visible with JavaScript disabled.
