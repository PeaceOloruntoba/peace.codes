# PeaceCodes portfolio

Personal portfolio for Peace Oloruntoba, built with Next.js App Router, React, TypeScript, and Tailwind CSS. The site runs on Cloudflare Workers through vinext so its server-side contact route is available in production.

## Local development

Use Node.js `22.23+` or `24.22+` for the Cloudflare CLI toolchain.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` while the Next.js development server is running. To develop using the Cloudflare Worker runtime, copy `.env.example` to `.dev.vars` and run `npm run dev:vinext` (port `3001`).

## Production checks and deployment

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
npm run deploy:vinext
```

The production build uses vinext and deploys to Cloudflare Workers. Configure the Worker name and Cloudflare account in `cloudflare.config.ts` as needed before deploying.

### Cloudflare Git deployment

This project needs a **Cloudflare Worker with Workers Builds** because `/api/contact` is a server route. The static Pages build in the deployment log runs `next build` and expects a `dist/` folder; it cannot deploy the Worker API route.

In Cloudflare, connect the GitHub repository to a Worker under **Workers & Pages → Create application → Workers Builds** (or connect the repository under an existing Worker’s **Settings → Builds**). Use these commands:

| Setting | Command |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npm run deploy:vinext -- --skip-build` |

Do not set a Pages output directory. Workers Builds uses `cloudflare.config.ts` and the generated Worker build output. The repository changes must be committed and pushed before Cloudflare can use this configuration.

## Contact form secrets

The contact form sends plain-text messages to the portfolio email address using Gmail SMTP. For local Next.js development, copy `.env.example` to `.env.local`; for Cloudflare/Vinext local development, copy it to `.dev.vars`. Set:

- `GMAIL_USER` — the Gmail address used to authenticate and send the email.
- `GMAIL_APP_PASSWORD` — a Google App Password, not your regular Google password.
- `CONTACT_TO` — optional recipient override; defaults to the email in `src/data/contact.ts`.

For production, add `GMAIL_USER` and `GMAIL_APP_PASSWORD` as secrets in the `peacecodes` Worker’s Cloudflare settings. `CONTACT_TO` can be a regular variable if you need a different inbox. Never commit `.env.local` or `.dev.vars`.

## Content and assets

- Update portfolio copy and work history in `src/data/`.
- Add project previews and company logos under `public/images/`.
- Site title, search description, Open Graph details, and canonical domain are configured in `app/layout.tsx`.
