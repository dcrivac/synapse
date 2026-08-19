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

## Deploy (Vercel)
1. Push to GitHub, import into Vercel.
2. Set `ANTHROPIC_API_KEY` and `NEXT_PUBLIC_SITE_URL` in project env vars.
3. Deploy. Marketing + compare pages prerender as static HTML; the two API
   routes run as serverless functions.

## Before real launch
- Replace demo auth; move workbench data from localStorage to a DB (e.g. Supabase/Postgres)
  if you want cross-device sync.
- Add rate limiting on `/api/*` (e.g. Vercel WAF or upstash/ratelimit) — the synthesize
  route spends your Anthropic credits.
- Competitor facts in `lib/data.js` were researched Aug 2026 — re-verify pricing/features
  before publishing, and keep the pages honest; that's what makes them rank.


