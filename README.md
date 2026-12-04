# Gerald for Family

Independent, static-first destination in Gerald's Universe. Site: https://family.geraldsomehow.workers.dev/

## Content release v1
Three comics, twelve nine-card shape sheets, four posters, panoramic banner, local branding and instrumental theme. Original Drive masters remain unchanged. Artwork is linked at full derivative resolution and downloadable. The single-page library keeps optional storytime audio playing while browsing its sections; explicit user playback, loop, default 55% volume where supported, no autoplay. No external assets, ads, analytics, tracking, embedded video, accounts or dependencies.

`src/pages/index.astro`, `public/styles.css`, `public/music.js`, `public/_headers` and `public/art/` form the static site. The no-index development policy remains until launch approval. `wrangler.jsonc` uses Worker family, assets ./public. Cloudflare deploys main.


## Arcade release v1 (approved preview v1.3)
Three independently accessible browser games under `public/games/`: Checkers (optional initial captures), Connect Four, and Tic-Tac-Toe. Shared artwork and JavaScript; local generated sound effects, deliberate movement animations, selectable avatars, same-device multiplayer, and Regular/Medium/Hard difficulty. No new services, external assets, or security-policy changes. Website music stops when navigating to a separate game page. Verify live browser play and mobile input before declaring the release verified.

## Astro migration — Family v1
All website pages share `src/layouts/SiteLayout.astro` and the existing Family header/footer. Static assets and accepted games remain under `public/`. Game logic and artwork are unchanged. Cloudflare Workers Builds: build command `npm run build`; deploy command `npx wrangler deploy`; root directory repository root. Astro outputs `dist/`.

### Publish content
Add approved images to `public/art/` and a Markdown entry to `src/data/family/`. Existing entries illustrate the metadata format. For a storybook, use `kind: storybook`, title, order, optional publishedAt/description, and ordered images (src and alt). Use `draft: true` for unpublished work. A storybook appears in the home library and `/storybooks/` once published. No HTML editing required.

For a local build: `npm ci && npm run build`. Keep `public/` for static assets only: do not add a duplicate HTML file for an Astro route. No tracking, advertising, external runtime dependencies, or change to noindex/security policy.
