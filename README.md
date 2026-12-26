# Kora Roasters — Specialty Coffee E-Commerce Storefront
- Webiste's Official Link: https://kora-roasters-nu.vercel.app/

A minimalist specialty coffee roastery storefront built with **React**, **Vite**, and **CSS**. Designed as a portfolio showcase focusing on clean component architecture, variant-aware cart state management, and responsive editorial UI with zero unnecessary external libraries.

## Key Features
- **Editorial Layout:** Warm, minimalist parchment and espresso design system (`Playfair Display` + `DM Sans`) with centralized CSS design tokens.
- **Interactive Product Catalog:** Category filtering (`All`, `Single Origin`, `Espresso`, `Filter`, `Decaf`) synchronized between the collections strip and shop section.
- **Inline Variant Customization:** Selectable grind profiles (`Whole Bean`, `Espresso`, `French Press`, `Pour Over`, `Cold Brew`) and weight tiers (`250g`, `500g`, `1kg`) with dynamic price updates and product-specific defaults.
- **Variant-Aware Slide-Out Cart:**
  - Composite key deduplication (`productId|grind|weight`) separates different variants while incrementing quantities for identical selections.
  - Persistent `localStorage` sync (`kora_cart_v1`).
  - Dynamic line-item totals, subtotal, free-shipping progress bar (`$45` threshold), and empty cart state.
  - Accessible drawer controls (`×` button, backdrop click, `Escape` key, and background scroll locking).
- **Newsletter Form:** Client-side email validation with inline feedback.

## Local Setup
```bash
npm install
npm run dev
