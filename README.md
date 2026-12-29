# DevLedger — the engineers' ledger

**Where engineers read, post, and ask anything.**

A Hacker News 2.0 community: share technology stories, discuss them,
like what's useful — then search the whole archive by asking questions
in plain English, with ranked sources.

**Live:** [getdevledger.vercel.app](https://getdevledger.vercel.app) ·
**Demo:** `demo@devledger.app` / `Demo@12345` (one-click button on the log-in page) ·
**Backend:** [devledger-api](https://github.com/Arifcodes11/devledger-api)

![DevLedger feed](docs/screenshot.jpg)

## In this edition

- **Feed** — latest posts with pagination, post creation/deletion,
  comments with edit/delete and counts, optimistic likes.
- **Ask anything** — natural-language AI search ranks posts + comments
  (TF-IDF retrieval, optional Gemini summary) with relevance scores;
  classic keyword search sits beside it.
- **Profiles** — public member pages, plus a private view of your
  posts, likes and comments.
- **Details** — BetterAuth email/password, light/dark themes, and
  cold-start-aware loading (the free API sleeps; the UI says it's
  waking up and retries the feed).

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 ·
shadcn/ui (Radix) · TanStack Query · BetterAuth client · Zod.
Deployed on Vercel; talks to the Hono API on Render + Neon Postgres.

```text
Browser ──► Vercel (this repo) ──► Render (devledger-api) ──► Neon
            credentials:"include"   BetterAuth session cookie
```

The session cookie lives on the API domain, so routes are guarded
client-side with `useSession()` — middleware on the Vercel domain can
never see that cookie.

## Run it locally

Needs Node.js 20+ and the API running locally (see
[devledger-api](https://github.com/Arifcodes11/devledger-api)).

```bash
git clone https://github.com/Arifcodes11/devledger-web.git
cd devledger-web
npm install
cp .env.example .env.local
npm run dev                  # http://localhost:4000
```

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SERVER_URL` | Yes | Public API URL, no trailing slash. Local: `http://localhost:3000` · Production: `https://devledger-api-ynsy.onrender.com` |

That's the only env var — no secrets in the client; sessions are
httpOnly cookies issued by the API.

## Status & docs

Live on free tiers (Vercel + Render + Neon; originally Azure, moved to
stay up at no cost). First request after idle can take up to a minute
while the API wakes. Scripts: `dev` (port 4000), `build`, `start`, `lint`.
Docs: [Architecture](docs/ARCHITECTURE.md) ·
[Development](docs/DEVELOPMENT.md) · [Deployment](docs/DEPLOYMENT.md) ·
[Principles](docs/PRINCIPLES.md) · [Contributing](CONTRIBUTING.md) ·
[Security](SECURITY.md)

Built solo by [Mohd Arif](https://github.com/Arifcodes11), Software Engineer.
MIT licensed — see [LICENSE](./LICENSE).
