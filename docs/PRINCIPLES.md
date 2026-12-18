# Development Principles — DevLedger — Web

How the Next.js frontend of DevLedger, a Hacker News 2.0 community for technology news and discussion is built and maintained. Individual academic project — built solo (2025).
Maintainer: [Mohammed Arif](https://github.com/Arifcodes11).

## Principles

- **SOLID.** Small units with one responsibility, depending on stable
  interfaces/seams rather than concrete details, so a part can change
  without rewriting its neighbours.
- **DRY.** Shared rules (validation, auth checks, formatting, UI
  primitives) live in one place and are reused, never copy-pasted.
- **KISS.** Prefer the simplest design that solves the real problem;
  complexity must earn its place.
- **YAGNI.** Build for today's verified need, not speculative futures.
  Leave a clean seam where growth is likely instead of building it now.
- **Separation of concerns / layered design.** Presentation, transport
  (routes/API), domain logic and data access stay in distinct layers with
  one-way dependencies. See [ARCHITECTURE.md](ARCHITECTURE.md).
- **12-Factor.** Configuration comes from the environment, backing
  services are attached resources, logs go to stdout, and the same build
  runs locally and in production. See [DEPLOYMENT.md](DEPLOYMENT.md).
- **Secure by design.** Least privilege, validate all input, never commit
  secrets, and enforce authorization on the server side of any trust
  boundary — client-side checks are UX, not security.
- **Testing & verification.** Changes are verified before merge (lint,
  production build, and exercising the affected flow end to end). There
  is currently no automated test suite in this repository; adding one for
  the highest-risk logic is welcome, and new logic should be written so
  it can be tested in isolation. Never claim a check passed that was not
  run.
- **Conventional Commits.** Commit messages follow
  `type(scope): summary` (`feat`, `fix`, `docs`, `refactor`, `chore`, …)
  so history stays readable and releases can be derived from it.
- **Pull-request reviews.** Every change lands through a PR that states
  what changed and how it was verified, stays small and focused, and is
  reviewed against these principles before merge. No direct pushes of
  unreviewed feature work to `main`.

## How this shows up in this codebase

- **Separation of concerns.** Route-local feature components live beside their route (`app/feeds/components/…`), reusable primitives live in `components/ui/`, and server-state logic lives in `hooks/` + TanStack Query — a page composes these layers instead of fetching, validating and rendering in one file.
- **Single responsibility (SOLID).** `RequireAuth` only guards routes, Zod schemas in `lib/extras/schemas/` only validate input, and `lib/integrations/better-auth/` only configures the auth client.
- **DRY.** Form validation reuses the shared Zod schemas (email, password, post, comment) instead of re-implementing rules per form; UI primitives in `components/ui/` are reused across feed, profile and auth screens.
- **KISS / YAGNI.** No global state library: TanStack Query owns server state and React state owns the rest, which is all this app needs.
- **Secure by design.** The only public env var is `NEXT_PUBLIC_SERVER_URL`; no secrets ship to the browser. Client guards are UX only — authorization is enforced by the API.
- **12-Factor config.** The API base URL comes from the environment, so the same build runs against a local API or the Render deployment.

## Related docs

- [Architecture](ARCHITECTURE.md) · [Development](DEVELOPMENT.md) ·
  [Deployment](DEPLOYMENT.md) · [Contributing](../CONTRIBUTING.md)
