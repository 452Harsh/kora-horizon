# KŌRA storefront development

## Starting point

Horizon 4.5.1, baseline c923e26. The working tree was clean. The homepage already has a shadow-DOM Three.js hero, four category cards plus an Accessories link, and a collection-backed bestseller grid using Horizon product forms. The theme has no local catalogue database. The 18 products and six collections are expected Shopify resources. Check their storefront availability in the development store.

The hero imports Three.js and uses painted canvas labels. Its current fallback links to the catalogue. It needs an image and product controls before WebGL starts, a lightweight reduced-motion path and cleanup when the editor removes the section. The current cards reuse one kit picture and lack hover media. Existing product and collection templates enable zoom, sticky details, recommendations, filters and sorting. Horizon supplies a main-menu header, predictive search, newsletter forms, customer account links and a cart drawer. Their presence in code is not a runtime test.

## Architecture and visual system

Keep Liquid responsible for prices, images, inventory, variant IDs, translations and URLs. Use Shopify product, collection, article and menu pickers in section schemas. Give each section its own settings and scoped styles. Use custom elements with instance-local listeners and teardown on disconnect. Prefer Horizon product forms, cart events and section rendering for updates. Request bundles through the locale-aware cart endpoint and refresh drawer sections. Never infer a discount from the selected items.

Use Horizon font pickers for DM Sans body and Space Grotesk headings, with italic Georgia for occasional editorial accents. Cream #F8F5E9 and forest #203C2B carry text. Matcha #A8BC75 and butter #F5DF8B support actions. Pink, ivory, lavender and peach identify flavours alongside text. Shared variables live in assets/kora-base.css and inherit into the hero. Gutters scale from 16 to 104 px and section spacing from 32 to 76 px. Keep navigation usable without motion or WebGL.

## Milestones and page plan

1. Foundation. Shared palette, type, spacing, focus and existing section alignment. Implemented in ee4b75e.
2. Global components. Announcement bar implemented in 0009c78. Next extend the sticky header and menu drawer with nested Shop links, featured collection photography, active states and keyboard handling. Build the footer with menu pickers, localisation, payment icons, privacy controls and a motion-safe wordmark.
3. Homepage. Improve hero fallback, flavour copy and CTAs. Add a pausable benefits strip, fifth category card and hover images. Build a shoppable flavour selector, Leaf to Cup story, campaign, recipe cards, repeat-order prompt, reviews, FAQ and newsletter. Label concept history and sample reviews explicitly.
4. Collection and search. Add breadcrumbs, category imagery and colours. Retain native facets, sorting and chips. Add desktop sidebar and mobile drawer, quick view, empty states and predictive suggestions. Check keyboard navigation and article results.
5. Product. Preserve native gallery, media, variants, quantity and checkout buttons. Add product details from metafields, preparation steps, flavour links, sticky purchase controls, complementary items and recently viewed products.
6. Bag and checkout. Style drawer and two-column cart. Check quantity edits, stock errors, duplicate clicks, notes, discounts and totals. Show shipping progress only with verified market rules. Use hosted checkout and account pages. Test orders on the development store only.
7. Discovery. Build the quiz with back and restart controls, then the matcha, bowl and accessory builder with variant review. Add a device-local wishlist. Present selling plans only when the product supports them.
8. Editorial pages. Create alternate templates for Our Story, preparation, FAQ, delivery and returns. Reuse Shopify contact forms and approved policy content. Build a recipe blog, article details and related products. Style password, 404 and empty states.
9. QA. Run npm run check and compare against 50 baseline warnings. Check widths 320, 375, 390, 768, 1024, 1440 and 1920 manually. Test keyboard focus, reduced motion, cart failures, editor reloads, currency formatting and image loading. Inspect canonical links, structured data and consent-aware events. Measure LCP, CLS, INP and Lighthouse before reporting results.
10. Portfolio. Capture the approved desktop and phone flows, a hero loop and a shopping walkthrough. Document architecture and measured results as a fictional concept project.

## Assets and Shopify dependencies

- Existing assets include four hero product photos, four lifestyle category photos and the ingredient atlas. Source the remaining 14 product photos, alternate angles, kit contents, accessory still life, leaf and whisking sequence, campaign portrait, recipe covers, footer illustration and spilled-matcha artwork.
- Verify the main-menu hierarchy, footer menus, product handles, Bestsellers collection and collection images. Add product metafields for tasting notes, sweetness, preparation, ingredients, allergens, storage and size. Populate only verified fields.
- Configure article metafields for preparation time, servings, ingredient and step lists and related product references. Assign templates when pages and the recipe blog exist.
- Review Search & Discovery filters, GBP and EUR market eligibility, shipping zones, returns, customer accounts, consent, newsletter, subscription terms and test payment settings in Shopify. No automatic shipping or subscription promises.
- Use npm run dev from this repository and follow the printed preview link. Theme editor settings control announcement blocks, timing, arrows and colours. Check the development preview before integrating changes. Keep publication and browser automation subject to explicit approval.
