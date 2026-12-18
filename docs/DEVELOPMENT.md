# Development — DevLedger — Web

## Local setup

Prerequisites: Node.js 20+, and the API running (locally from
[devledger-api](https://github.com/Arifcodes11/devledger-api), or point at
the live API).

```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_SERVER_URL=http://localhost:3000
npm run dev                  # http://localhost:4000
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server on port 4000 (Turbopack) |
| `npm run build` | Production build — run before every PR |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | Yes | Public API URL, no trailing slash. Local `http://localhost:3000`, production `https://devledger-api-ynsy.onrender.com` |

Never commit real secrets. Local values belong in an untracked env file;
production values belong in the hosting provider's settings. If a secret
is ever pasted into chat, an issue or a commit, rotate it immediately.

## Workflow

1. Branch from `main` with a descriptive name (`feat/…`, `fix/…`,
   `docs/…`).
2. Make one focused change; keep formatting consistent with
   `.editorconfig`.
3. Verify (below), then open a PR using the template. Commits follow
   Conventional Commits — see [PRINCIPLES.md](PRINCIPLES.md).
4. Address review comments; squash-merge once approved and verified.

## Verification checklist

- `npm run lint` and `npm run build` pass.
- Log in with the demo account, load the feed, open a post, comment,
  like, search (keyword and AI search), and check light/dark themes.
- Confirm https://getdevledger.vercel.app returns 200 after deploy.

There is currently no automated test suite in this repository, so the
manual checks above are the merge gate — run them and state the result
honestly in the PR.
