# PeaceCodes portfolio

Personal portfolio for Peace Oloruntoba, built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Local development

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` while the development server is running.

## Production checks

```bash
npm run lint
npm run typecheck
npm run build
```

The production build is a static Next.js export in `out/`. The portfolio does not require a server, API routes, or runtime environment variables.

## Cloudflare Pages

This project is configured for Cloudflare Pages using Next.js static export. In the existing Pages project, set:

| Setting | Value |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Production branch | Your production Git branch |

Cloudflare Pages will install dependencies, build the site, and publish `out/` for each deployment. For a local Pages runtime preview after building, run `npm run preview`.

## Content and assets

- Update portfolio copy and work history in `src/data/`.
- Add project previews and company logos under `public/images/`.
- Site title, search description, Open Graph details, and canonical domain are configured in `app/layout.tsx`.

