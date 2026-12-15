# ChidiApps
Next.js App Router + React + TypeScript. The existing landing page has been migrated to reusable components, keeping the original design, illustrated concepts, pricing and scroll reveals.

## Local development
Node.js 22 or later. Run `npm install`, then `npm run dev`. Use `npm run build` to create the static export in `out/`.

## Cloudflare Workers Builds
- Repository: kennethokereke100/chidiapp
- Project name: chidiapp
- Production branch: main
- Root directory: repository root
- Build command: npm run build (Cloudflare normally installs dependencies before this)
- Deploy command: npx wrangler deploy
- No environment variables needed for the initial static website.

The Wrangler config serves only the Next.js export. No server runtime or OpenNext adapter is required for this version.

## Integration status
The inquiry form prepares/copies an inquiry locally only. No submission endpoint, Stripe integration, authentication, database, or monitoring service is connected. Add these separately; never put private keys in public frontend code. Static export does not support server actions or dynamic server routes. Future server-side functionality can use a separate Worker or a compatible Next.js adapter.

Original HTML is available in Git history (commit a881382e3d5eff1782c8ab6cf4e1af55b5e5b48f).
