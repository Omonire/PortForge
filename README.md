# PortForge

**AI-powered portfolio engineering.** PortForge connects to a developer's GitHub, analyses their repositories, extracts *verifiable* engineering evidence, and generates a real, editable portfolio website — with an AI agent that edits the actual source files from natural-language requests.

> Core principle: **never fabricate experience.** Every generated factual claim traces to evidence (GitHub metadata, README, releases) or is explicitly labelled as an AI interpretation. If documentation is missing, PortForge says so instead of inventing a story.

## Quick start (zero infrastructure)

```bash
npm install
cp .env.example .env        # sensible dev defaults are built in; edit secrets before any real deployment
npm run dev:api             # http://localhost:4000  (health: /api/health)
npm run dev:web             # http://localhost:3000
```

Then register, open **Connected accounts**, and connect GitHub by username (public repos, instant) or by a read-only personal access token (unlocks your private repos). Select repositories → they are analysed into project profiles with sourced evidence → generate a portfolio → edit it in the built-in Monaco editor or via the AI assistant → preview → publish.

### Verified end-to-end (smoke test)

```bash
node scripts/smoke.mjs      # register → real GitHub discovery → analysis → generate → build → preview → edit → publish
```

## What's implemented

- **Accounts & security** — registration/login with bcrypt password hashing, JWT sessions, protected routes, profile edit, account deletion (cascades all user data), AES-256-GCM encryption for stored GitHub tokens, per-IP rate limiting, CORS allow-list, Zod validation everywhere, audit log.
- **GitHub intelligence** — OAuth token exchange support, username + token connection modes, repository discovery/sync, README/language/release analysis, framework detection, structured project profiles, evidence with provenance (`VERIFIED_FACT` / `AI_INTERPRETATION` / `USER_PROVIDED` / `UNVERIFIED_ASSUMPTION`), contradiction + missing-data reporting.
- **Knowledge layer** — persistent project/evidence records with 384-dim embeddings and cosine retrieval (local adapter); PostgreSQL + pgvector schema (`apps/api/prisma/schema.prisma`) for production.
- **AI agent** — provider-independent LLM abstraction (any OpenAI-compatible endpoint), structured-output validation with safe fallback, prompt versioning constants, token/cost tracking per run, timeouts, evidence-aware context retrieval. Without an API key it uses a clearly-labelled deterministic local generator — never silently pretending to be an LLM.
- **Portfolio generation & editing** — generates real `index.html` / `styles.css` / `script.js` files per user (responsive, accessible, SEO meta), Monaco source editor with save, natural-language edits that modify actual files, version history.
- **Isolated builds & preview** — builds validate in a child process with a scrubbed environment (no secrets), path-traversal guards, timeouts and build logs. Generated code never executes inside the API server.
- **Publishing (beta)** — publishes the built portfolio via PortForge preview URLs after a successful build. `username.portforge.dev` requires buying the domain + DNS (documented, not faked).
- **Dashboard** — overview, connected accounts, repositories, project intelligence (evidence viewer), portfolio editor, AI assistant, preview & publishing, usage metering, account settings. Real states everywhere: loading, empty, error, success.
- **Usage metering** — AI runs, tokens, estimated cost, publish events; billing-ready schema, payments deliberately off in the free beta.
- **Tests & CI** — Vitest unit + API integration tests (crypto, intelligence, agent, embeddings, auth, generation/build/preview), TypeScript strict, GitHub Actions CI.

## Repository layout

```
apps/api    Express + TypeScript API (modular: security, db, github, ai, builds)
apps/web    Next.js 14 + React + Tailwind dashboard (white/blue design system)
docs/       PRD, architecture, design, API, database, security, deployment…
scripts/    smoke.mjs — live end-to-end verification
docker-compose.yml   PostgreSQL (pgvector) + Redis for production-like local runs
```

## Documentation

See [docs/](docs/) — [PRD](docs/PRD.md) · [Architecture](docs/ARCHITECTURE.md) · [Design system](docs/DESIGN.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [Security](docs/SECURITY.md) · [Development](docs/DEVELOPMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Environment](docs/ENVIRONMENT.md) · [Implementation checklist](docs/IMPLEMENTATION.md) · [Changelog](docs/CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

## Honest limitations (beta)

- Local dev uses a file-store adapter mirroring the Prisma schema; run Postgres via `docker compose up -d` and migrate with Prisma for production persistence at scale.
- Without `OPENAI_API_KEY`, generation uses the local template provider (labelled in every run record).
- GitHub OAuth callback completes via the dashboard token flow in this beta; full signed-state OAuth is documented in [docs/SECURITY.md](docs/SECURITY.md).
- Version *restore* records history today; full snapshot storage lands with the PostgreSQL deployment.
- `portforge.dev` subdomains need domain purchase + DNS — not claimed as ready.

Licence: MIT.
