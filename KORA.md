# KŌRA local theme

This repository starts from Shopify Horizon 4.5.1 at 4a79bff. It does not contain customisations from the Shopify admin or the standalone animation.

## Development

Use Node 24. Run these commands from this folder.

- `npm ci` restores the pinned dependencies after cloning. They are already installed on this Mac.
- `npm run check` validates the theme. The untouched theme returned 50 warnings and no errors at setup.
- `npm run dev` targets kora-matcha-studio.myshopify.com. Sign in to Shopify when prompted and open the preview URL printed in Terminal. Shopify renders Liquid online and the CLI syncs saves to a development theme. Stop with Control-C. This command does not publish the theme.

## Git

Start each feature with `git switch -c feature/hero` from main, choosing a fresh branch name each time. Use `git status` and `git diff` to review edits, then stage specific files with `git add` and commit with `git commit`. Merge reviewed changes into main.

Shopify's repository is named upstream. Use `git fetch upstream` to inspect updates before merging them. No personal origin is configured. Keep store credentials outside Git. Avoid editing the same templates in the admin and locally at the same time.
