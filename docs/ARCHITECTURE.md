# Architecture — DevLedger — Web

The Next.js frontend of DevLedger, a Hacker News 2.0 community for technology news and discussion.

- **Live:** https://getdevledger.vercel.app
- **Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui (Radix) · TanStack Query · BetterAuth client · Zod
- Backend: [devledger-api](https://github.com/Arifcodes11/devledger-api) — live API https://devledger-api-ynsy.onrender.com
- Individual academic project — built solo (2025).

## Frontend / backend separation

This repository is **frontend only**. DevLedger is deliberately split
across two repositories:

| Concern | Repository | Hosting |
| --- | --- | --- |
| Frontend (this repo) | [devledger-web](https://github.com/Arifcodes11/devledger-web) | Vercel — https://getdevledger.vercel.app |
| Backend API | [devledger-api](https://github.com/Arifcodes11/devledger-api) | Render — https://devledger-api-ynsy.onrender.com |
| Database | (managed by the API) | Neon Postgres |

The frontend never talks to the database directly. Every data request goes
to the API with `credentials: "include"` so the BetterAuth session cookie
(which lives on the API domain) is sent. Because that cookie is not visible
on the Vercel domain, route protection is a client-side guard
(`components/auth/RequireAuth.tsx` + `useSession()`), not Next.js
middleware. The API remains the authority: it re-checks the session and
ownership on every mutation.

## Repository layout

```
app/            Routes and route-local feature components
  (auth)/       Log-in / sign-up pages
  feeds/        Feed, create-post, comments, likes, search
  posts/        Single-post view
  profile/      Signed-in user's profile
  users-profile/ Public member profiles
components/
  ui/           Reusable UI primitives (shadcn/ui + project components)
  auth/         RequireAuth route guard
  providers/    App shell, TanStack Query and theme providers
hooks/          Data hooks (current user, comment counts, mobile)
lib/
  integrations/ BetterAuth client and TanStack Query setup
  extras/schemas/ Zod schemas shared by forms
  environment/  Typed access to NEXT_PUBLIC_SERVER_URL
  utils.ts      Small shared helpers
docs/           Project documentation and screenshot
```

## Design notes

- Layering and the reasoning behind it are in
  [PRINCIPLES.md](PRINCIPLES.md); local setup is in
  [DEVELOPMENT.md](DEVELOPMENT.md); hosting is in
  [DEPLOYMENT.md](DEPLOYMENT.md).
- Keep new code in the layer it belongs to: UI in the presentation layer,
  request handling in routes/handlers, reusable logic in shared modules,
  and data access behind its existing boundary. If a change needs a new
  layer or moves files across layers, say so explicitly in the PR.
