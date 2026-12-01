# Synapse — Next.js port

Production port of the Synapse prototype: an AI research workbench in the
Gemini Notebook (NotebookLM) companion category, plus an SEO comparison funnel.

## Stack
- Next.js (App Router), plain JS/JSX, no CSS framework — design tokens in `app/globals.css`
- Anthropic Messages API, called server-side only (`app/api/*`)

## Routes
- `/` — landing (static, JSON-LD SoftwareApplication)
- `/signin` — demo auth (localStorage; swap in Clerk / Auth.js / Supabase before launch)
- `/app` — the workbench (client): capture with AI auto-tagging, folders/notebooks/tags,
  search, prompt library, cross-source synthesis with citations, Markdown export
- `/compare` — comparison hub
- `/compare/[slug]` — 7 statically generated comparison pages, each with unique
  title/meta/canonical/OG + FAQPage/BreadcrumbList/Product JSON-LD
- `/sitemap.xml`, `/robots.txt` — generated from `app/sitemap.js` / `app/robots.js`
  (robots disallows `/app` and `/api`)

## Run it
```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY + real site URL
npm run dev
```

## Deploy (Cloudflare Workers)
Runs on the Workers free plan through the [OpenNext adapter](https://opennext.js.org/cloudflare).
Config lives in `wrangler.jsonc` and `open-next.config.ts`.

1. Deploy from your machine with `npm run deploy`, or connect the repo in Workers Builds
   with build command `npx opennextjs-cloudflare build`, deploy command
   `npx opennextjs-cloudflare deploy`, and non-production branch deploy command
   `npx opennextjs-cloudflare upload`.
2. Set the key once the Worker exists: `npx wrangler secret put ANTHROPIC_API_KEY`
   (or Settings, Variables and Secrets in the dashboard).

`wrangler.jsonc` attaches the Worker to `synapse.crivac.com`. The marketing and compare
pages are prerendered and served from static assets; only the two API routes run code
per request. `npm run preview` builds and serves it locally in the Workers runtime.

## Before real launch
- Replace demo auth; move workbench data from localStorage to a DB (e.g. Supabase/Postgres)
  if you want cross-device sync.
- `/api/*` is rate limited in the Worker: 10 captures and 4 syntheses per visitor per
  minute, plus a hard daily cap on estimated Anthropic spend across everyone
  (`DAILY_AI_BUDGET_USD` in `wrangler.jsonc`, $1 by default). The cap lives in the
  `AiBudget` Durable Object in `worker/`.
- Competitor facts in `lib/data.js` were researched Aug 2026 — re-verify pricing/features
  before publishing, and keep the pages honest; that's what makes them rank.


