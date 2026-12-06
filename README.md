# Kalyan Ceramics — v3

A third variant for the same business, built in `v3/` so the
original (`index.html`, `css/`, `js/` at the project root) stays untouched.
Both sites are served from the same static server.

## Run

```bash
# from the project root
python -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173/v2/`. The original is at `/index.html`.

No build step, no dependencies. All assets are local.

## Design (v2)

- **Palette:** bone `#F5F0E6`, forest `#1B3A31`, clay `#B4664A`, brass `#B08A52`.
  Deliberately different from v1's cream/terracotta/cobalt.
- **Type:** Instrument Serif (display) + Manrope (sans).
- **Shape language:** rectangular buttons (2px radius), hairline rules, numbered
  sections, editorial asymmetry. No custom cursor, no preloader, no GSAP — motion
  is restrained vanilla JS so it doesn't read as an "AI demo".
- **Motion:** IntersectionObserver reveals with ~70ms grouped stagger, sticky
  header shadow, accessible fullscreen menu, native `<details>` FAQ. Content is
  visible without JavaScript (`.js` gating on `[data-reveal]`).

## Images

Real photography, downloaded and cropped locally with ffmpeg (no hotlinks):

| File | Source | Notes |
|---|---|---|
| `assets/img/hero.jpg` | Unsplash photo `1600566752355-35792bedcfea` | slate bathroom, 1000×1250 |
| `assets/img/studio.jpg` | Unsplash photo `1594026112284-02bb6f3352fe` | oak shelving, 900×1124 |
| `assets/img/col-marble.jpg` | Unsplash photo `1564540583246-934409427776` | marble + brass mirrors, 800×1000 |
| `assets/img/col-subway.jpg` | Unsplash photo `1584622650111-993a426fbf0a` | subway shower, 800×1000 |
| `assets/img/col-checker.jpg` | Unsplash photo `1552321554-5fefe8c9ef14` | checkerboard bath, 800×1000 |
| `assets/img/col-slate.jpg` | Unsplash photo `1620626011761-996317b8d101` | grey tiled bath, 800×1000 |
| `assets/img/col-stone.jpg` | Unsplash photo `1507089947368-19c1da9775ae` | white kitchen/marble, 800×1000 |
| `assets/img/col-wood.jpg` | Pexels photo `6585756` | geometric oak wall, 800×1000 |
| `assets/img/project-kalyan.jpg` | Unsplash photo `1600566753086-00f18fb6b3ea` | sunlit living room, 1200×800 |
| `assets/img/project-dombivli.jpg` | Unsplash photo `1600585154340-be6161a56a0c` | dusk house exterior, 1200×800 |
| `assets/img/project-thane.jpg` | Unsplash photo `1600607687939-ce8a6c25118c` | open plan timber wall, 1200×800 |
| `assets/img/visit.jpg` | Unsplash photo `1595428774223-ef52624120d2` | vanity + brass taps, 900×1124 |
| `assets/img/og.jpg` | crop of `project-dombivli.jpg`, 1200×630 | Open Graph image |

Unsplash: https://unsplash.com — Pexels: https://www.pexels.com. Credit the
photographers when publishing; the photo IDs above let you find them.

## REPLACE markers

Search the markup for `<!-- REPLACE` and the footer for `<!-- REPLACE -->`:

- Real domain (canonical, OG url, JSON-LD url/image).
- Authorised brand list in the brand strip (confirm authorised dealers).
- Live rate card / prices (per sq ft, inclusive of GST).
- Real reviews (testimonials).
- Contact email (`hello@kalyanceramics.example`).
- Form endpoint (currently shows a success state only — no submission).
- GSTIN, site credit line.
- Google Maps query for directions.

## Differences from v1

- Different palette, type, shape language and motion profile.
- No GSAP, ScrollTrigger, custom cursor, preloader, or product visualiser.
- Real photographs instead of placeholders/generated art.
- Form is simpler (no multi-step) and does not submit anywhere yet.
- Both sites coexist; v1 is untouched.

## Deploy

Static site: upload the contents of `v3/` to any static host, or serve the
project root and point the document root at `v3/`. Keep `assets/` alongside
`index.html`. No server-side code.
v3 adds GSAP 3.12 (ScrollTrigger): hero split-fade, parallax, magnetic buttons, 3D tilt, custom cursor, brand marquee, count-up, horizontal project scroll, scroll progress. v2 untouched.
