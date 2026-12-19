# Sifna K & Mohammed Fazil · Safna & Ameer — Digital Wedding Invitation

A luxury, single-page digital invitation for **two functions on the same day** (Sunday,
17 January 2027): a sealed ivory envelope that the guest physically
opens — the satin ribbon unties and slips away, the wax seal (stamped S·F · S·A) cracks, the flap folds back on its
deep-green damask lining, and the invitation rises out of the pocket while the envelope settles into
shadow — then unfolds into the full invitation (both couples), countdown, event details and closing blessing.

Built with **React + Vite + Tailwind CSS + Framer Motion**, deployable to Netlify as-is.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Deploying to Netlify

1. Push this folder to a Git repository (or drag `dist/` into the Netlify UI).
2. Build command `npm run build`, publish directory `dist` — already in `netlify.toml`.
3. **Set the site URL so WhatsApp previews work.** Open Graph images must be absolute URLs,
   so add an environment variable in Netlify:

   ```
   VITE_SITE_URL = https://your-site-name.netlify.app
   ```

   It is injected into `index.html` at build time (`vite.config.js` → `inject-site-url`).
   Without it, `og:image` falls back to the relative path `/og-image.jpg`.

## Where everything lives

| File | What it does |
| --- | --- |
| `src/data/wedding.js` | **All wedding details in one place** — names, date, time, venue, quotes, Maps link. |
| `src/components/EnvelopeScene.jsx` | The opening experience (ribbon → seal → flap → letter → dissolve). |
| `src/components/InvitationCard.jsx` | Section 2, the arch-topped ivory invitation. |
| `src/components/Countdown.jsx` | Section 3, countdown locked to IST. |
| `src/components/EventDetails.jsx` | Section 4, the three detail cards + Google Maps button. |
| `src/components/Closing.jsx` | Section 5, "Two Hearts, One Journey". |
| `src/components/Ornaments.jsx` | Vector dividers, sprigs, motifs, corner curls, vine edges. |
| `src/components/WaxSeal.jsx` / `RibbonBow.jsx` | Hand-drawn wax seal and satin bow (pure SVG). |
| `src/components/Reveal.jsx` | Scroll-triggered reveal + the gate that holds the card back until opening. |
| `src/styles/index.css` | Design tokens, paper surfaces, button styles, reduced-motion rules. |
| `src/fonts/` + `src/styles/fonts.css` | Self-hosted woff2 subsets (no external font CDN at runtime). |
| `public/media/` | Generated paper textures, the botanical set (`floral-corner-*`, `floral-wreath-*`, `floral-jasmine-*`, `floral-bloom-*` in a gold and a light tint), venue illustration. |
| `tools/og.html`, `tools/icon.html` | Sources used to re-render `og-image.jpg` and `apple-touch-icon.png`. |

### Re-rendering the social image

```bash
python3 - <<'PY'
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for src, out, w, h, kind in [
            ("tools/og.html", "public/og-image.jpg", 1200, 630, "jpeg"),
            ("tools/icon.html", "public/apple-touch-icon.png", 180, 180, "png"),
        ]:
            ctx = await b.new_context(viewport={"width": w, "height": h})
            pg = await ctx.new_page()
            await pg.goto(f"file://{__import__('os').getcwd()}/{src}")
            await pg.evaluate("document.fonts.ready")
            await pg.wait_for_timeout(700)
            await pg.screenshot(path=out, type=kind, quality=88 if kind == "jpeg" else None)
        await b.close()
asyncio.run(main())
PY
```

---

## Details worth knowing

- **Timezone-safe countdown.** The target is `2027-01-17T11:00:00+05:30` — an absolute
  instant — so every guest sees the same countdown regardless of their device timezone.
- **Opening scene timeline** (≈5.5 s, four distinct beats): ribbon unties `0.0s` →
  ribbon slips away `0.70s` → **wax breaks on its own beat** `1.18s` (the halves fall and are
  gone before the flap moves) → flap folds back over the green lining `1.96s` → invitation
  rises out of the pocket `3.08s` → scene dissolves `0.55s` from `4.32s` → the invitation
  fades up `0.56s` later, so **the hand-off is serialised, never a double exposure** →
  unmount `5.48s`. The letter is a true miniature of the card it becomes, so the swap reads
  as one continuous object rather than a cut.
- **The envelope must be sealed, literally.** The pocket's mouth (`clip-path`) and the flap's
  triangle share the *same* V at 60% of the height. If the mouth is shallower than the flap,
  a wedge of green lining shows around the flap's edges and the envelope looks half-open
  before anything has been touched. Keep those two geometries identical.
- **Botanical artwork.** Every flower, sprig, wreath and petal is generated line art
  (`floral_raw/` masters → keyed to alpha → `public/media/*.webp`), not a CSS shape.
  The hero, card, countdown, details and closing each carry their own arrangement, drifting
  slightly against the scroll.
- **Reduced motion.** `prefers-reduced-motion` shortens the scene, disables the motes,
  parallax and reveals, and turns scrolling animation off.
- **Accessibility.** The envelope button is a real `<button>` with an aria-label, the page
  behind it is `inert` until opened, focus is handed to the invitation afterwards, and
  decorative artwork is `aria-hidden`.
- **Live map.** The details section embeds Google Maps (`maps.google.com/maps?q=…&output=embed`)
  for the venue address. Google resolves the pin, so **no coordinates are hard-coded or
  invented** — the embed currently resolves to the KNG Convention Center listing on Majid Road,
  Kottakkal. The frame also carries an “Open in Maps” link and the “Get Directions” button
  (`google.com/maps/search/?api=1&query=…`).
- **The hero.** Address line, stacked names, date, the envelope (tap anywhere on it) and the
  “Open Invitation” button — the accessible control. The wax seal carries a slow halo so the
  thing to press is obvious.
- **No RSVP, gallery, guestbook or contact forms** — the experience is the invitation.

### Quality checks

`tools/qa/` holds the Playwright scripts used to audit the build — `page-check.py` (full-page
scroll at 390×844 and 1440×900), `stage-check.py` (frame sweep of the opening choreography) and
`frame-check.py`. They expect the dev server on `:5173` and write screenshots you can review.

### Fonts

Playfair Display (names, numerals) · Cormorant Garamond (headings, italic lines) ·
Montserrat (letterspaced supporting text) · Amiri (Arabic, including the Basmala).
All four are self-hosted subset woff2 files so the typography is identical offline.
