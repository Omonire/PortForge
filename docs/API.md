# PortForge — API Reference

Base: `http://localhost:4000`. Auth: `Authorization: Bearer <JWT>` (from register/login). Errors: `{ "error": "..." }` with appropriate status codes.

## Health
- `GET /api/health` — service, storage mode, AI provider, GitHub OAuth configuration.

## Auth
- `POST /api/auth/register` `{name,email,password}` → `{token,user}`
- `POST /api/auth/login` `{email,password}` → `{token,user}`
- `GET /api/auth/me` · `PATCH /api/auth/me` `{name}` · `DELETE /api/auth/me` (cascading delete)

## GitHub
- `GET /api/github/status` — connection state, username, last sync, OAuth availability/URL
- `POST /api/github/connect-username` `{username}` — public-repo discovery + sync
- `POST /api/github/connect-token` `{token}` — validates token, encrypts at rest, syncs owned/collab repos
- `POST /api/github/sync` · `POST /api/github/disconnect`
- `GET /api/github/callback?code=` — OAuth exchange endpoint (see SECURITY.md for beta flow note)

## Repositories / projects / evidence
- `GET /api/repositories`
- `POST /api/repositories/:id/select` `{selected}` (first select triggers analysis)
- `POST /api/repositories/:id/analyze`
- `GET /api/projects` · `GET /api/evidence` (each item: kind, claim, source, confidence)

## Portfolios
- `GET /api/portfolios` · `POST /api/portfolios` `{name,instruction}` → generates files, builds, returns `{portfolio,build,files,ai}`
- `GET /api/portfolios/:id` · `GET /api/portfolios/:id/files`
- `PUT /api/portfolios/:id/files` `{path,content}` (path-traversal guarded)
- `POST /api/portfolios/:id/edit` `{instruction}` — natural-language edit → rebuild → new version
- `GET /api/portfolios/:id/versions` · `POST /api/portfolios/:id/versions/:version/restore`
- `POST /api/portfolios/:id/build` · `GET /api/portfolios/:id/builds`
- `GET /preview/:userId/:portfolioId/*` — static preview of built files
- `POST /api/portfolios/:id/publish` — requires a succeeded build; returns preview-URL publishing info

## Usage / admin / audit
- `GET /api/usage` — events, AI runs, estimated cost, billing readiness
- `GET /api/admin/overview` (admin role) · `GET /api/audit`
