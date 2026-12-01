# Deployment

Cloudflare Pages builds and serves the site at https://smul.dev.

- `main` is for development.
- `production` is live: every push to it triggers a Cloudflare Pages build (`npm run build`, output `build`).
- Pushes to other branches get preview URLs on `portfolio-website.pages.dev`.

To deploy, run `./scripts/deploy.sh` (or `scripts\deploy.bat`) from a clean `main`. It merges `main` into `production` and pushes.

Check a build locally first:

```bash
npm run build
npm run preview
```
