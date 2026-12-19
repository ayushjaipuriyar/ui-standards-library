---
title: "Shopify Polaris"
description: "The standalone Polaris documentation site no longer exists: polaris.shopify.com redirects to shopify.dev/docs/api/polaris (verified for /, /foundations, /com…"
---

- **Organisation:** Shopify
- **Official hub:** https://polaris.shopify.com/ → redirects to https://shopify.dev/docs/api/polaris
- **Status:** ◐ Structure mapped. Rule extraction pending.
- **Platform:** Shopify admin (web), embedded apps, POS, email.

## Important structural finding

The standalone Polaris documentation site no longer exists: `polaris.shopify.com` redirects to `shopify.dev/docs/api/polaris` (verified for `/`, `/foundations`, `/components`, `/tokens/color`). Polaris is now documented as part of shopify.dev, split between the Polaris web-component API, App Home, app design guidelines and UI-extension APIs.

## Documentation map (shopify.dev)

- Polaris references index https://shopify.dev/docs/api/polaris
  - Using web components https://shopify.dev/docs/api/polaris/using-polaris-web-components
  - App Home (iframe) https://shopify.dev/docs/api/app-home
  - App Home (UI extension) https://shopify.dev/docs/api/app-home-ui-extension
  - Admin UI extensions https://shopify.dev/docs/api/admin-extensions
  - Checkout UI extensions https://shopify.dev/docs/api/checkout-ui-extensions
  - Customer account UI extensions https://shopify.dev/docs/api/customer-account-ui-extensions
  - POS UI extensions https://shopify.dev/docs/api/pos-ui-extensions
  - Analytics (ShopifyQL) https://shopify.dev/docs/api/app-home/latest/web-components#analytics
- App design guidelines https://shopify.dev/docs/apps/design
  - Visual design https://shopify.dev/docs/apps/design/visual-design
  - Layout https://shopify.dev/docs/apps/design/layout (linked, not yet fetched)
  - App structure https://shopify.dev/docs/apps/design/app-structure (linked, not yet fetched)
  - Accessibility https://shopify.dev/docs/build/accessibility (linked, not yet fetched)
- App Home reference https://shopify.dev/docs/api/app-home
  - Web components https://shopify.dev/docs/api/app-home/latest/web-components
  - Page patterns https://shopify.dev/docs/api/app-home/latest/patterns
  - App Bridge APIs https://shopify.dev/docs/api/app-home/latest/apis
  - App Bridge web components https://shopify.dev/docs/api/app-home/latest/app-bridge-web-components
  - Versioning https://shopify.dev/docs/api/app-home/latest/web-components/versioning

No updated dates were visible on fetched pages.

## Extracted guidance

Labels: [standard] = Shopify states a requirement; [recommendation] = best practice. URLs on shopify.dev.

### App design guidelines https://shopify.dev/docs/apps/design
- [standard] Build embedded apps with Shopify App Bridge so the title bar and nav live in admin chrome; one frontend must render on desktop and Shopify mobile.
- [recommendation] Use Polaris components and best practices for apps embedded in the admin.
- [recommendation] Design mobile-first; most online-store traffic is mobile.
- [recommendation] Match the rest of the Shopify admin rather than being different for its own sake.
- [standard] Make a good-faith effort at common UX best practices and hold a high bar for design quality.
- [standard] Build with accessibility best practices so the app works for all merchants and their customers.
- [recommendation] Meeting "Built for Shopify" design requirements earns preferential treatment in the App Store.

### Visual design https://shopify.dev/docs/apps/design/visual-design
- [standard] Background-to-text contrast at least 4.5:1 (WCAG AA).
- [standard] App icon: PNG or JPG, square 1200×1200 px, no rounded corners, no Shopify logo or imagery you don't own.
- [recommendation] Icon fills 10/16ths to 12/16ths of the space, 1/16th (75 px) margin, minimal text, readable on white and light gray backgrounds.
- [standard] Never rely on colour alone for context; alerts include messaging or iconography.
- [standard] Colour roles only for state, never to tell categories apart: green = positive/done, yellow = paused/incomplete, orange = in progress/needs attention, red = impossible/blocked/error.
- [standard] Most text in a legible neutral colour (black or dark gray); don't use green or red to entice or draw attention.
- [recommendation] Headings distinct by size, weight or both; never colour alone or underlines that read as links.
- [recommendation] Icons consistently in lists; one illustration style; express brand through illustration and imagery, not over-branded layouts.

### Layout https://shopify.dev/docs/apps/design/layout
- [standard] Design responsively for all screen sizes and devices.
- [standard] Single-column layout for homepages; `inlineSize` `large` for resource index pages; two-column for visual editors; the settings pattern for settings pages.
- [recommendation] Follow the 4 px spacing grid the admin is built on; use the stack component.
- [standard] Don't mix information densities within one page.
- [standard] Keep most content inside containers (cards); never put paragraphs directly on the background.
- [standard] Give each section its title via the section's `heading` property, not a separate heading above it.
- [standard] Interactive cards get at most one primary styled action.
- [standard] Each table row gets at most one severity signal; tertiary or icon-only buttons (or one menu button) in the last cell; no primary buttons in tables.

### App structure https://shopify.dev/docs/apps/design/app-structure
- [standard] Don't recreate the admin's sidebar, top bar or search inside the app body.
- [standard] Use the app window only for focused, immersive tasks launched from a button in the app body; it must not launch from app nav (App Store requirement).
- [standard] Primary navigation in the app window's top bar; don't duplicate primary actions.
- [standard] Prompt to save unsaved changes before exiting full-screen, but avoid unnecessary interruptions.
- [standard] Admin UI extensions can't display promotions, ads or review requests (App Store requirement).
- [standard] App block content stays under 600 px tall (paginate if needed), input fields always visible, informative empty state.
- [standard] Admin action content stays under 1200 px, at most two steps of pagination.
- [standard] Don't duplicate content between admin blocks and admin actions.

## What still needs doing

- Fetch the not-yet-read pages (layout, app structure, accessibility).
- Extract Polaris component guidance: index tables, resource lists, forms, banners, empty states, loading states, modals, page actions.
- Extract content guidelines and merchant-facing conventions.
- Record the governance/versioning model (App Home versioning, Polaris releases).
