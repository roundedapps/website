# Deployment Guide

## Hosting

- **Provider**: Cloudflare (Worker named `website`, serving static assets)
- **Domain**: roundedapps.com and www.roundedapps.com (DNS on Cloudflare)
- **Email**: still hosted at Bluehost; its DNS records live in Cloudflare as DNS only

## How to publish

Push to `main`. Cloudflare Workers Builds runs `npm run build` (Next.js static
export into `out/`) and then `npx wrangler deploy`, using `wrangler.jsonc`.
The new version is live about a minute after the push.

Pushes to other branches get a preview address instead of going live.

## Notes

- `public/flags.json` must stay at https://roundedapps.com/flags.json unchanged:
  Accessbox 1.0 to 1.2 still read it (retired in 1.3, see the Nov 1 security audit).
- The Worker name in the Cloudflare dashboard must match `name` in `wrangler.jsonc`.
