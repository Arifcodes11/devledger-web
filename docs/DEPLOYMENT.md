# Deployment — DevLedger — Web

Hosted on **Vercel (Hobby, free, no card)** with the Next.js preset.

1. Import this repo into Vercel.
2. Set `NEXT_PUBLIC_SERVER_URL=https://devledger-api-ynsy.onrender.com`.
3. Deploy, then set the API's `WEB_CLIENT_URL` to the frontend origin
   (`https://getdevledger.vercel.app`) so CORS and BetterAuth trust it.

Notes:

- Pushes to `main` deploy automatically; a bad deploy is rolled back by
  reverting the commit (or promoting a previous Vercel deployment).
- The Render free API sleeps when idle, so the first request can take up
  to a minute; the UI shows a "waking up" state and retries the feed.
- Originally deployed on Microsoft Azure; moved to Vercel + Render + Neon
  free tiers because Azure's free subscription is time-limited.

## Environment variables (production)

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | Yes | Public API URL, no trailing slash. Local `http://localhost:3000`, production `https://devledger-api-ynsy.onrender.com` |

## Release & rollback

- `main` is the deployable branch; merge only verified PRs.
- Record user-visible changes in [CHANGELOG.md](../CHANGELOG.md) under
  *Unreleased*.
- To roll back, revert the offending commit and redeploy (or promote the
  previous deployment in the hosting dashboard), then verify the live URL
  above returns 200.
