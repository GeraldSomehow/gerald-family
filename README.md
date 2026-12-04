# Gerald for Family

Independent, static-first destination in Gerald's Universe. Site: https://family.geraldsomehow.workers.dev/

## Content release v1
Three comics, twelve nine-card shape sheets, four posters, panoramic banner, local branding and instrumental theme. Original Drive masters remain unchanged. Artwork is linked at full derivative resolution and downloadable. The single-page library keeps optional storytime audio playing while browsing its sections; explicit user playback, loop, default 55% volume where supported, no autoplay. No external assets, ads, analytics, tracking, embedded video, accounts or dependencies.

`public/index.html`, `public/styles.css`, `public/music.js`, `public/_headers` and `public/art/` form the static site. The no-index development policy remains until launch approval. `wrangler.jsonc` uses Worker family, assets ./public. Cloudflare deploys main.

For local source preview: `python3 -m http.server 8080 --directory public`. The release requires all asset files in public/art before merging into main; verify content and live playback after deployment.

## Arcade release v1 (approved preview v1.3)
Three independently accessible browser games under `public/games/`: Checkers (optional initial captures), Connect Four, and Tic-Tac-Toe. Shared artwork and JavaScript; local generated sound effects, deliberate movement animations, selectable avatars, same-device multiplayer, and Regular/Medium/Hard difficulty. No new services, external assets, or security-policy changes. Website music stops when navigating to a separate game page. Verify live browser play and mobile input before declaring the release verified.
