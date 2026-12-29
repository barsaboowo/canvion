# Canvion Ltd

Use Node.js 22 and npm. Run `npm ci` and `npm run dev` for local development.

## Cloudflare Workers

The connected Worker is named `canvion`. Use `npm run build` as the build command and `npx wrangler deploy` as the deploy command from the repository root. Keep `wrangler.jsonc` in Git so Wrangler serves the static export in `out` directly. Run `npx wrangler deploy --dry-run` after building to validate without publishing.

## Alternative deployment with Cloudflare Pages

Connect this folder as the project root. Use `npm run build` and set the build output directory to `out`. The site is fully static.

For a direct upload, build locally and upload the contents of `out` with index.html at the archive root. Rebuild after every edit.

Edit English and Korean copy in `app/locales/en.json` and `app/locales/ko.json`. Keep the keys in sync. i18next renders the translations at build time. English routes live in `app/(en)` and Korean routes in `app/ko`.

Shared components and Tailwind utilities live in `app/site.js`. Theme colours, fonts and shared Tailwind styles live in `app/style.css`.
