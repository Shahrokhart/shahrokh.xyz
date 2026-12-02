# shahrokh.xyz

Website of Shahrokh Heidari — graphic designer and illustrator. Static site served by GitHub Pages.

## Structure
- `content/site.json` — name, email, intro (en/fr/fa), publications, social links
- `content/works.json` — every work, stored once. Copy `_example`, fill it, add to `items`. Images go in `media/<section>/`.
  A work shows only when it has an `image` and `approved` is not `false`.
- `assets/css/site.css`, `assets/js/site.js` — design system, galleries, viewer, languages (EN / FR / فا with RTL)
- `scripts/build.py` — regenerates the HTML pages (`python3 scripts/build.py`). Not needed when only adding works.

## Phase status (master sitemap)
- Phase 1 (architecture, navigation, templates): in progress — awaiting artist approval of the design
- Not yet built: per-work detail pages, CMS dashboard, contact form service, shop (print provider + Stripe), legal pages
