# KŌRA Phase 2 performance report

Branch `feature/kora-performance-optimisation` started from Phase 1 commit `484327e`. The local development watcher synced the changes to its development theme. No live theme push, publication, product changes, paid apps or browser automation.

## Measured local file sizes

- All tracked theme assets, including unrelated Horizon code and all image variants, 6,533,872 → 3,554,986 bytes (45.6% smaller).
- KŌRA artwork and textures, including every small and full file, 4,873,945 → 2,092,790 bytes (57.1% smaller).
- Three.js r170, 691,648 → 488,506 bytes (29.4% smaller).
- First ingredient request, 1,865,549 → 102,772 bytes (94.5% smaller). Three.js and initial ingredient together, 2,557,197 → 591,278 bytes (76.9% smaller).
- Desktop powder attributes for 48,000 points, 1,344,000 → 960,000 bytes (28.6% smaller). This calculation excludes GPU driver overhead and the rest of the scene.

Bytes on disk, without HTTP transfer compression. These are neither measured page weights nor page-speed scores. A responsive slot normally selects one variant. Admin product photos remain in Shopify Files and are delivered via image_url and image_tag. Their transferred sizes depend on Shopify's negotiated encoding, viewport and pixel ratio.

| Image | Original bytes | Full WebP bytes | Small WebP bytes |
|---|---:|---:|---:|
| kora-category-1.jpg | 219,553 | 85,634 | 25,282 |
| kora-category-2.jpg | 183,908 | 65,080 | 20,730 |
| kora-category-3.jpg | 220,704 | 85,204 | 24,764 |
| kora-category-4.jpg | 270,119 | 127,516 | 35,944 |
| kora-scene-0.jpg | 448,743 | 192,664 | 53,448 |
| kora-scene-1.jpg | 409,515 | 156,128 | 44,834 |
| kora-scene-2.jpg | 339,081 | 128,784 | 46,526 |
| kora-scene-3.jpg | 592,309 | 314,524 | 88,630 |
| kora-scene-4.jpg | 324,464 | 120,900 | 34,906 |
| kora-ingredients.png | 1,865,549 | 441,292 across four tiles | — |
| Ingredient 0 | shared | 102,772 | — |
| Ingredient 1 | shared | 132,858 | — |
| Ingredient 2 | shared | 107,198 | — |
| Ingredient 3 | shared | 98,464 | — |

The four tiles are original, strawberry, vanilla and coconut in order. Original files are in the separate KORA-phase1-originals folder and in Git. Full photos preserve 900 × 900 or 1536 × 1024 dimensions. Smaller variants use 480 or 720 px widths. WebP quality settings were 87 full, 86 small and 91 with alpha for 627 × 627 ingredient tiles. Check label edges, grain and transparency visually before release.

## What changed and why

- Fixed-size JPEGs made small cards and phones fetch large art. A shared Liquid snippet now supplies responsive candidates and dimensions, including in category, story, recipe, menu and bundle slots. Hero and collection leads take priority. The homepage poster, copy and links are in declarative shadow markup with a JS fallback for fragments.
- Early Horizon sections marked whole grids eager. Collection, search and cart suggestions now use browser viewport loading. The gallery keeps main-image priority and on-demand zoom resolution, while secondary media and the hidden zoom copy use lazy loading. Native filters, variant switching, recommendations, carousel behaviour and checkout remain intact. Custom bestseller secondary images wait for hover or focus.
- The original hero already imported Three.js dynamically but started it immediately on intersection, loaded one shared PNG and drew four labels at startup. The new code waits for the poster or a bounded timeout, schedules idle startup and only prepares the next texture as rotation approaches. Manual changes request the selected texture. Generated geometry means there are no external model files to compress. Mesh pairs share geometry and material, use a single transparent pass and use per-flavour UVs. Powder uses typed arrays and one brightness float. Compact devices use a lower mesh resolution, 16,000 points and a lower frame budget. The renderer caps pixel ratio and backing size. Inactive, paused and offscreen loops stop scheduling frames. Resource cleanup runs on section teardown and context loss. Reduced motion, Save-Data and very low memory retain the poster.
- Removed unused Three.js exports without changing version. The checked-in bundle needs no runtime package install. To rebuild, use tools/hero-three.mjs with three 0.170.0 and esbuild 0.28.1 in an isolated build folder. Bundle as minified ESM, prepend the upstream MIT license and preserve the output as assets/kora-three.js.
- The small base stylesheet is inlined. Horizon already deduplicates font faces and uses swap, so typography, essential global CSS, import maps and native module loading remain. The search dialog now waits for first open to fetch recent results. Inline search remains independent. Recently viewed cards wait until nearby, wishlist requests run four at a time and shared in-flight requests reuse responses without retaining stale prices. The cart still refreshes its authoritative state after an add. Quiz, bundle and footer controls retain the existing shared module and theme editor listeners.

## Validation

Shopify Theme Check scanned 420 files with zero errors and the same 50 warnings as Phase 1. The package provides no separate test script. Run `npm run check` and `node tools/check-hero.mjs`. The latter uses real Three.js geometry and stubbed canvas, texture loading and renderer. It checks imports, initial texture selection, cycling, manual controls, pausing, visibility and teardown. It cannot verify WebGL shaders or visual output. All 22 WebPs decoded and all ten preserved originals matched Phase 1 byte for byte. The development watcher retried initially aborted asset uploads successfully.

Local HTTP checks below count HTML image elements, including those in templates. Counts are not network requests. All five routes returned 200 without rendered Liquid errors.

| Route | Images | Lazy | High priority |
|---|---:|---:|---:|
| / | 36 | 35 | 1 |
| /collections/all | 24 | 23 | 1 |
| /products/ceremonial-matcha | 9 | 8 | 1 |
| /search?q=matcha | 22 | 22 | 0 |
| /cart | 9 | 9 | 0 |

## Manual testing before publishing

1. Run `npm run dev` in the theme directory and open the CLI preview URL. Use 320, 390, 820 and 1440 px widths. Compare with Phase 1, including a short landscape screen. Verify no jumping CTA, broken cropping, hidden text, missing ingredients or changed fonts.
2. In DevTools disable cache, reload with network throttling and inspect the waterfall. Confirm the poster precedes Three.js, only ingredient 0 starts with the renderer, and hover photos wait for interaction. Verify the next flavour, rapid manual selection, pause, background tab, scrolling away and back, reduced motion and offline texture fallback. Use Performance and Memory while adding and removing the hero in the theme editor.
3. Check collection sorting and filtering, keyboard navigation, image rollover, product gallery and zoom, variant pricing, predictive search with history and rapid typing, wishlist, recently viewed, quick view, quiz, bundle, drawer totals, cart edits, checkout handoff and newsletter. Avoid real orders. Check the recipe, mobile menu, FAQ and footer on both breakpoints.
4. For comparable numbers use separate unpublished Shopify previews of the baseline and this branch, identical content and preview settings, same device/network profile, fresh caches and three or more runs per route. Compare median mobile and desktop Lighthouse, LCP, CLS and transferred bytes before optional 3D. Test interactions with DevTools and use real-user monitoring for field INP. Verify the page under test is the storefront, not a password gate. Local CLI timing includes proxy and hot-reload overhead. Preview timings may include Shopify preview tooling. Production measurements require a separate authorised release and real traffic.
5. Targets remain unverified. Desktop 95+, mobile 90+, LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms and under 1 MB before optional 3D. No browser automation, visual equivalence checks, live benchmarks or Lighthouse runs were performed. Native lazy loading can fetch images near the viewport before scrolling. Third-party scripts, CDN caching and actual device GPU behaviour remain variable.

## Implementation commits

- 6bbbd32 Serve responsive WebP artwork and lazy-load catalogue and secondary product media
- 0d3f7cc Stage hero rendering behind the poster and load per-flavour WebP textures with a smaller Three.js bundle
- 47c57d8 Retire the legacy ingredient atlas after retaining a separate original
- c65da35 Defer hover images, search and recent shelves and bound wishlist requests
- dbc85d1 Test hero lifecycle and refine tablet, zoom and cart image priorities

## Changed project files

The image table covers asset replacements. Other source changes follow.

- `assets/kora-hero.css`
- `assets/kora-hero.js`
- `assets/kora-store.js`
- `assets/kora-three.js`
- `assets/predictive-search.js`
- `layout/theme.liquid`
- `sections/kora-bestsellers.liquid`
- `sections/kora-builder.liquid`
- `sections/kora-categories.liquid`
- `sections/kora-details.liquid`
- `sections/kora-editorial.liquid`
- `sections/kora-flavours.liquid`
- `sections/kora-hero.liquid`
- `sections/kora-saved-card.liquid`
- `sections/kora-story.liquid`
- `sections/main-404.liquid`
- `snippets/card-gallery.liquid`
- `snippets/kora-menu.liquid`
- `snippets/kora-photo.liquid`
- `snippets/product-media.liquid`
- `tools/check-hero.mjs`
- `tools/hero-three.mjs`
