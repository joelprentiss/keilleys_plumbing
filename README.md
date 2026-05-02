# Keillys Plumbing Website

Static React and Tailwind website for Keillys Plumbing, LLC, built with Vite.

## Cloudflare Pages Deployment

Use Cloudflare Pages for this project, not Wrangler or Workers.

Cloudflare Pages settings:

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Deploy command: leave blank
- Root directory: leave blank unless this app is moved into a subfolder

Do not use `npx wrangler deploy` for this static Vite site. Wrangler deploy is for Workers and can fail after a successful Vite build because this project outputs static files to `dist/`.
