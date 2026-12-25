# Smart Attend website: design

The site follows the project's own banner and app, not another website.

**Colour**

| Token | Light | Dark | Role |
|---|---|---|---|
| `--band` | #0b43d6 | #0a34a8 | Top of the page, from the project banner |
| `--brand` | #0a4fe0 | #1d5cf0 | Main buttons and selected choices |
| `--link` | #0a4fe0 | #8fb3ff | Links and focus outline |
| `--ink` / `--muted` | #0b1530 / #4a5675 | #e9effc / #aab7d4 | Text |
| `--paper` / `--wash` / `--line` | #fff / #eef3fd / #d3def2 | #0a1226 / #101b37 / #26355c | Page, tinted sections, borders |
| `--ok` / `--stop` | #047857 / #be123c | #4ade9f / #ff8fa5 | Present or passed / absent or refused, always with an icon or word |

Inside the phones the colours are the app's own light theme: indigo #4a3fdd, emerald #047857.

**Type:** Space Grotesk for headings, DM Sans for text (both from the banner). Outfit appears only inside the phones,
because the app uses it. Text is never smaller than 14px outside the phones.

**Shape:** radius 10px for controls, 18px for tiles, 28px for panels. Only the phones have a shadow.

**Icons:** one set of 24px line icons, defined once in `index.html`.

**Motion:** the animations are the explanation, so they show real app steps in the real order. The phone demo can be
paused, stops when off screen, and waits for Play when the visitor prefers reduced motion.

**Facts:** student names are made up. Messages in quotation marks are the app's own. Update the version, sizes and
"Tested" lists with each release.
