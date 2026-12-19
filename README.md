# DevLedger — Web

**Technology news and discussion for engineers.**

DevLedger is a Hacker News 2.0 community: post technology stories, discuss
them, like what is useful, and search the whole archive by asking questions
in plain English (natural-language AI search with ranked sources).

- **Live demo:** [getdevledger.vercel.app](https://getdevledger.vercel.app)
- **Backend:** [devledger-api](https://github.com/Arifcodes11/devledger-api) — live API https://devledger-api-ynsy.onrender.com
- **Built:** 2025
- Individual academic project — built solo (2025)
- **Demo login:** `demo@devledger.app` / `Demo@12345` (one-click button on the log-in page)

<p align="center"><img src="docs/screenshot.jpg" alt="DevLedger — technology news feed" width="720"></p>

## Features

- Email/password auth (BetterAuth) with client-side route guards
- Latest-posts feed with pagination, post creation and deletion
- Comments with edit/delete, comment counts, optimistic likes
- Public member profiles + private profile (my posts / liked / commented)
- **AI search:** natural-language questions ranked over posts + comments
  (TF-IDF retrieval, optional Gemini summary) with relevance scores
- Keyword search, light/dark themes, cold-start-aware loading states

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 ·
shadcn/ui (Radix) · TanStack Query · BetterAuth client · Zod

## Architecture

```
Browser ──► Vercel (this repo, Next.js)
   │
   └─────► Render (devledger-api, Hono) ──► Neon Postgres
             BetterAuth session cookie (SameSite=None; Secure)
```

The session cookie lives on the API domain, so the frontend guards routes
client-side with `useSession()` — Next.js middleware on the Vercel domain
can never see the cookie. Every API fetch sends `credentials: "include"`.

## Local setup

Prerequisites: Node.js 20+, and the API running locally (see `devledger-api`).

```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_SERVER_URL=http://localhost:3000
npm run dev                  # http://localhost:4000
```

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | Yes | Public API URL, no trailing slash. Local: `http://localhost:3000` · Production: `https://devledger-api-ynsy.onrender.com` |

## Deployment (free tier, no card)

1. Import this repo into **Vercel** (Hobby plan, Next.js preset).
2. Set `NEXT_PUBLIC_SERVER_URL=https://devledger-api-ynsy.onrender.com`.
3. Deploy. Then set the API's `WEB_CLIENT_URL` to the Vercel URL
   (`https://getdevledger.vercel.app`) so CORS + auth trust the origin.

Note: the Render free API sleeps when idle; the first request after a
while can take up to a minute. The UI shows a "waking up" message and
retries the feed automatically.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server on port 4000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Deployment note

Originally deployed on Microsoft Azure. Moved to Vercel + Render + Neon
free tiers because Azure's free subscription is time-limited (popular
services free for 12 months, then pay-as-you-go) — this setup stays live
long-term at no cost.

## Security

- Security headers on every response (Content-Security-Policy, X-Frame-Options
  DENY, X-Content-Type-Options nosniff, Referrer-Policy, Permissions-Policy,
  HSTS); `X-Powered-By` disabled.
- No secrets in the client: the only public env var is `NEXT_PUBLIC_SERVER_URL`.
  Sessions are httpOnly cookies issued by the API — never stored in JS.
- All user content is rendered as text by React (no `dangerouslySetInnerHTML`),
  so post/comment text cannot inject markup.
- API calls go only to the DevLedger API origin (enforced by CSP `connect-src`).

## Development & project structure

Backend: [devledger-api](https://github.com/Arifcodes11/devledger-api) — live API https://devledger-api-ynsy.onrender.com

| Document | Contents |
| --- | --- |
| [docs/PRINCIPLES.md](docs/PRINCIPLES.md) | Development principles (SOLID, DRY, KISS, YAGNI, 12-Factor, secure by design) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Frontend/backend separation and repository layout |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | Local setup, scripts and verification checklist |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Hosting, environment and rollback |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |

## Author

Built by [Mohammed Arif](https://github.com/Arifcodes11).

© 2025 Mohammed Arif. All rights reserved.
