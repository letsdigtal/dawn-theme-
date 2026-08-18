# Rooted — Scalp-Care Shopify Theme (Dawn 16 based)

A production-ready Shopify theme built on [Shopify Dawn 16.0.0](https://github.com/Shopify/dawn), redesigned as a premium scalp-care / textured-hair storefront with:

- **Full-bleed hero** with soft scrim, eyebrow, headline, CTA and trust badges
- **3-step product routine slider** with numbered dot navigation and swipe support
- **Story section** with an image + floating customer-quote card
- **Science section** with animated stats row
- **Press quotes slider + outlet marquee**
- **"What's Inside" ingredient cards** on the product page
- Scroll-reveal animations, tasteful hover states, pill buttons, teal/aqua brand palette
- Fully responsive across mobile, tablet, and desktop

## Structure

| Path | Purpose |
|---|---|
| `sections/home-hero.liquid` | Homepage hero |
| `sections/product-routine.liquid` | Numbered 3-product showcase |
| `sections/story-quote.liquid` | Story + quote card split |
| `sections/science-split.liquid` | Science + stats split |
| `sections/press-marquee.liquid` | Press quotes + logo marquee |
| `sections/product-inside.liquid` | Ingredient cards (product page) |
| `assets/brand.css` | Brand design system layer |
| `assets/scroll-reveal.js` | Reveal animations + sliders |
| `templates/index.json` | Homepage composition |
| `templates/product.json` | Product page composition |
| `preview/` | Static HTML preview (not part of the theme — excluded from upload via `.shopifyignore`) |

All photography/renders in `assets/` are original, AI-generated placeholders — swap them for your
own product photography in the theme editor (each custom section has image pickers).

## Upload to your Shopify store

**Option A — Shopify CLI (recommended):**

```bash
npm i -g @shopify/cli@latest
shopify theme push --store your-store.myshopify.com
```

**Option B — ZIP upload:** Shopify Admin → Online Store → Themes → *Add theme → Upload zip file*.
ZIP the contents of this repo (`layout/`, `templates/`, `sections/`, `snippets/`, `assets/`,
`config/`, `locales/`) and upload.

## After upload

1. **Customize → Theme settings**: brand wordmark (header logo), social links, favicon.
2. Replace the placeholder copy/products in each homepage section; point the routine steps at
   your real products (each *Product step* block has a product picker).
3. Update the press section quotes/outlets and the ingredient cards to match your formulas.
4. Set your store menus: main menu + footer menu under *Navigation*.

> Note: the design recreates a layout *style* for the scalp-care category with fully original
> copy and imagery. Replace all placeholder text (brand name "Rooted", quotes, claims, stats)
> with your own brand's verified content before launch.
