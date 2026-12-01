# Deployment

A Cloudflare Worker (`portfolio-website`, static assets only, config in `wrangler.jsonc`) serves the site at https://smul.dev.

- `main` is for development.
- `production` is live: every push to it builds (`npm run build`) and deploys `build/` with `npx wrangler deploy`.

To deploy, run `./scripts/deploy.sh` (or `scripts\deploy.bat`) from a clean `main`. It merges `main` into `production` and pushes.

Check a build locally first:

```bash
npm run build
npm run preview
```
