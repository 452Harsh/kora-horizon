# KŌRA | Horizon portfolio build

## Case study

KŌRA is a concept store for UK matcha shoppers. A first-time buyer can explore flavour profiles, answer five questions and build a tea ritual from available variants. Returning shoppers can go straight to bestsellers or revisit products saved on their device. The design pairs large editorial photography and a rotating tin with quieter product grids and clear purchase controls.

For a client walkthrough, switch tins, show the reduced-motion fallback, choose a flavour through the finder, inspect a product, build a kit and change quantities in the bag. Finish in the theme editor by changing the featured collection. Record this on desktop and mobile after testing. No conversion or performance results have been measured.

## Local development

Open this folder in VS Code. Run `npm ci` if dependencies are missing, then `npm run dev` and sign in with store access. Use the URL printed by Shopify CLI, normally http://127.0.0.1:9292/. Enter the storefront password when prompted. Run `npm run check` before sharing changes. The packaged theme can also be uploaded to the theme library for an unpublished preview. Uploading a ZIP does not transfer catalogue data.

## Implementation on feature/kora-storefront

The foundation provided Horizon, the tin hero, categories and bestseller cards. Horizon still owns product forms, cart rendering, accounts and the checkout handoff. Liquid supplies catalogue data. KŌRA's JavaScript uses the Shopify AJAX cart and Horizon events. Saved and recent products use browser storage and do not sync across devices.

| Commit | Scope |
| --- | --- |
| ade9841 | Campaign images, responsive styles and variant controls |
| 4b7a936 | Home discovery, finder, ritual builder, saved items and editorial sections |
| 457dbf0 | Collection, product, journal, navigation and cart components |
| d8dae18 | Home, product, article, page and other templates, header and footer integration |
| 79fd2c0 | Hero fallback, mobile navigation, product previews and 404 |
| Final integration | Policy pages, recipe schema, budget question, consent-aware events and cart dialog handling |

Use `git log --name-status feature/kora-foundation..HEAD` for the file list per change. Sections live in sections/kora-*.liquid, shared markup in snippets/kora-*.liquid and motion and interaction code in assets/kora-*. Adjust section settings and order in the theme editor.

## Store setup

1. Verify the 18 products against the CSV before importing anything again. Match image filenames to handles under Products → Media. Keep the first four if already attached. Check generated labels and product descriptions against approved details.
2. Populate and publish collections with handles pure-matcha, flavoured-matcha, matcha-kits, culinary-matcha, accessories and bestsellers. Check stock and variant availability. Select featured products, collections and images in the theme editor.
3. Create pages and assign matching template suffixes for our-story, matcha-guide, faq, delivery-returns, contact, recipes and matcha-finder. Add approved content for privacy, terms, refund, cookies and accessibility. Review Shopify policies and link the pages in navigation. Template choices depend on the theme available in admin.
4. Set up the recipes blog. Add article images and custom metafields prep_time, servings, ingredients and steps (both lists of single-line text for recipe schema), and products (list of product references). Review product custom fields for tasting_notes, sweetness, allergens, ingredients, storage, specifications, preparation and size. Remove demo content before launch.
5. Configure UK pricing and any EUR market in Markets. Check currency and taxes in checkout. Configure shipping rates before enabling the optional delivery progress display. The builder adds individual items. Configure any discounts separately.
6. Check menus, filters, newsletter, account settings, customer privacy and analytics consent. Connect a reviews provider for verified reviews and a selling plan provider for subscriptions if needed. Use Shopify admin for checkout branding, payment testing and shipping. Keep demo reviews clearly identified or remove them.

## Release checks

Theme Check inspected 419 files with zero errors and the same 50 warnings as the foundation. The local preview redirects to the password page. Complete the following checks after unlocking it.

- At 375, 768 and 1440 px check hero loading, image cropping, menus, touch targets, keyboard focus, Escape, reduced motion and zoom.
- Test search and filters, empty results, sold-out variants, quiz back and restart, wishlist persistence, product quick view, bundle totals and a failed cart request.
- Confirm the drawer, full cart and checkout agree after quantity edits and removals. Place a test order with a test payment method and check delivery and currency.
- Validate recipe markup with populated articles. Check consent and analytics, run Lighthouse and accessibility checks, then capture final screenshots and a walkthrough.
