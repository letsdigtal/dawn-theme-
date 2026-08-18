# Sage Editorial — Luxury Skincare/Haircare Shopify Theme (Dawn 16 based)

A production-ready Shopify theme built on [Shopify Dawn 16.0.0](https://github.com/Shopify/dawn),
rebuilt into a minimal, editorial, sage-green luxury skincare landing experience.

## Homepage experience (section order)

1. Ultra-thin dark-sage announcement bar (`scheme-2`)
2. Transparent integrated header — serif wordmark, tiny uppercase nav, hover underlines
3. Hero — product composition, overlapping serif headline, quiet boot intro (scale 1.04 → 1, lifted text)
4. First product feature — thin circular **SHOP NOW** CTA, tall bottle, serif title, `1 2 3` pagination, SVG wave strip
5. Story — bordered portrait frame, pale overlay, micro uppercase eyebrow, circular **LEARN MORE**
6. Testimonial — oversized italic serif quote, cutout portrait, floating motion, waves
7. Formulated — top-down ingredient frame, bold call-out sentence, **TRY A $2 SAMPLE** micro link + circle CTA
8. In the Press — serif quote, animated link, low-opacity publication row with side arrows
9. Newsletter — two-line uppercase headline, underline email field, SIGN UP underline hover
10. Ghost serif **Our Products** heading before footer
11. Footer — muted social icons (hover lift), FAQ / CONTACT, tiny legal row
12. Fixed bottom-left droplet mark — **Try a $2 sample**

## Files

| Path | Purpose |
|---|---|
| `assets/lux.css` | Whole design system (sage palette, CTAs, waves, reveals, footer) |
| `assets/scroll-reveal.js` | Boot intro, once-only IO reveals, hero parallax, cursor |
| `sections/lx-*.liquid` | Hero, product feature, story, testimonial, formulated, press, newsletter, products heading, footer |
| `snippets/lx-waves.liquid` | Reusable SVG wave strip |
| `snippets/lx-circle-cta.liquid` | Reusable thin circular CTA |
| `templates/index.json` / `templates/product.json` | Compositions |
| `preview/` | Static preview (`/preview/index.html`) — Git only, excluded from upload |

All photography is original AI-generated placeholder imagery in `assets/` on the sampled sage background —
swap in your own photography via each section's image pickers in the theme editor.

Typography: Cormorant Garamond (serif display) + Inter (sans) loaded in `layout/theme.liquid`.

## Upload

- Shopify CLI: `shopify theme push --store your-store.myshopify.com`
- Or ZIP the repo contents → *Online Store → Themes → Add theme → Upload zip*.

Fonts/colors then live in *Theme settings* (`settings_data.json` ships the sage palette as `scheme-1..5`).

> Replace all placeholder copy (brand wordmark, quotes, claims, product names, press names) with your
> own verified brand content before launch. The preview uses the reference wordmark only for visual
> comparison against your supplied screenshot.
