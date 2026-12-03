# Gerald for Family

Independent, static-first destination in Gerald's Universe for Pre-K through elementary learners, families and caregivers.

Initial development preview: https://family.geraldsomehow.workers.dev/ (deployment must be verified separately).

## Source

- `public/index.html`: initial homepage and honest coming-soon sections.
- `public/styles.css`: responsive shared Gerald visual language and temporary CSS banner.
- `public/_headers`: restrictive security and no-index headers for development preview.
- `wrangler.jsonc`: Cloudflare Workers static assets, Worker name `family`.

No runtime framework, scripts, third-party assets, analytics, ad integrations, user accounts or video embeds. Approved content and banner artwork will be added separately. Future video providers must guarantee ad-free playback; adjust the content security policy only for an approved provider. Keep Google Drive masters intact.

## Preview and deployment

Run `python3 -m http.server 8080 --directory public` for local layout preview. Cloudflare-specific headers apply on Workers, not this local server.

Deploy through the authorized Gerald Cloudflare account using the existing Git integration or `npx wrangler deploy` from the repository root. Confirm the account and Worker name before deployment. Do not promote the preview on Gerald Home or remove no-index protections until the launch is approved.

A Studio MidKnight production.
