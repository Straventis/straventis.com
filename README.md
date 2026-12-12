# straventis.com

The main Straventis Advisory Group website, rebuilt from Squarespace as a static
[Astro](https://astro.build) site hosted on Cloudflare Workers static assets (free plan).

Subdomain sites live in their own repos and their own Cloudflare Pages projects:

| Site | Repo |
| --- | --- |
| contentiq.straventis.com | Straventis/contentIQ |
| focal.straventis.com | Straventis/focal |
| depthv1.straventis.com | Straventis/depth |
| depthv2.straventis.com | Straventis/depthv2.0 |
| aurix.straventis.com | Straventis/auri-public |
| blog.straventis.com | Straventis/blogPosts (GitHub Pages) |

## Working on it

```sh
npm install
npm run dev       # local preview at http://localhost:4321
npm run build     # static output in ./dist
```

Pages that existed on Squarespace are listed in `src/data/pages.json` and rendered by
`src/pages/[slug].astro` at the same URLs, so links keep working. Replace a placeholder
by adding its own file, e.g. `src/pages/about.astro`.

## Sandbox preview

Pushes to the `sandbox` branch build with `SANDBOX=1` and publish to GitHub Pages at
https://straventis.github.io/straventis.com/ (marked noindex). Work happens on `sandbox`;
it is merged to `main` when ready. The sandbox is removed after cutover.

## Deploying

Cloudflare Workers Builds deploys `main` automatically once the repo is connected
(build command `npm run build`, deploy command `npx wrangler deploy`).
`straventis.com` and `www` stay on Squarespace until cutover; email DNS records
(MX, SPF, DKIM, DMARC) are never touched by this repo.

## Security

- Security headers (CSP, HSTS, frame and referrer policies) in `public/_headers`.
- No secrets in the repo; use Cloudflare secrets or `.dev.vars` (git-ignored).
