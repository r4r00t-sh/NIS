# Nanmai Infosolutions (NIS)

Company website for **Nanmai Infosolutions**. Tagline: **Empowering Safety, Enabling Trust.**

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run contrast` | Contrast report |
| `npm run test:e2e` | Playwright tests |

## Environment

See `.env.example`.

- `NEXT_PUBLIC_SITE_URL` — canonical site URL
- `RESEND_API_KEY` — if empty, contact and careers forms log to the server console
- `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL`
- Turnstile keys, optional
- `NEXT_PUBLIC_GA4_ID` or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, loaded only after cookie consent

## Editing content

Most copy lives in typed files:

- `src/config/site.ts` — contact, hours, socials, booking link
- `src/content/home.ts` — hero headlines and home sections
- `src/content/services.ts`
- `src/content/work.ts`
- `src/content/about.ts`
- `src/content/careers.ts`
- `src/content/legal.ts`
- `src/content/insights/*.mdx`

A CMS can later replace these modules without changing page layout. Keep **[CONFIRM]** markers until facts are real. Do not invent clients, awards, stats, testimonials, team members, addresses or certifications.

## Brand

Place official files in `public/brand/`:

- `nis-logo-full.png` (current supplied lockup, dark backgrounds only)
- icon and wordmark crops used until SVGs arrive

Header and footer stay dark so the white NIS wordmark and lime tagline remain readable.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Add the environment variables from `.env.example`.
4. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
5. Deploy. Vercel detects Next.js automatically.

## Docker

The default Dockerfile expects Next standalone output. Enable it in `next.config.ts` if you use Docker in production:

```ts
output: "standalone"
```

Then:

```bash
docker build -t nis-web .
docker run --env-file .env.local -p 3000:3000 nis-web
```

## Tests

```bash
npx playwright install chromium
npm run test:e2e
```
