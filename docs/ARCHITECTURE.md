# PortForge — Architecture

```mermaid
flowchart LR
  DEV[Developer browser] --> WEB[Next.js dashboard<br/>apps/web]
  WEB -->|REST + JWT| API[Express API<br/>apps/api]
  API --> GH[GitHub API<br/>OAuth / token / username]
  API --> AI[AI providers<br/>OpenAI-compatible | local-template]
  API --> STORE[(Store adapter<br/>local file ⇄ Prisma/PostgreSQL+pgvector)]
  API --> BUILD[Isolated build worker<br/>child process, scrubbed env]
  BUILD --> PREV[Static preview<br/>/preview/:userId/:portfolioId]
  API --> METER[Usage metering + audit log]
```

## Modules (apps/api/src)
- `security/` — bcrypt password hashing, JWT auth + guards, AES-256-GCM token encryption.
- `db/` — domain types + storage adapter. Local zero-config file store mirrors the Prisma schema entity-for-entity; production swaps in PostgreSQL/pgvector behind the same service layer. `seed.ts` creates a demo account.
- `github/` — provider integration layer (`client.ts`: OAuth exchange, repo/language/README/release fetching) and the intelligence engine (`intelligence.ts`: deterministic, provenance-tagged evidence extraction).
- `ai/` — `provider.ts` (LLM + embedding abstraction, timeouts, token/cost accounting) and `agent.ts` (evidence-aware generation/editing, structured-output validation with safe local fallback, cosine context retrieval).
- `builds/` — path-safe file management and isolated validation builds (child process, scrubbed env, timeout).
- `app.ts` — routes: auth, GitHub connect/sync/disconnect, repositories, projects, evidence, portfolios (generate/edit/files/versions/builds), preview, publish, usage, admin, audit. Rate limiting + CORS + Zod validation at the boundary.

## Background jobs
Redis + BullMQ are supported in the production topology (`docker-compose.yml`); local development intentionally runs synchronously with the same service contracts so no infrastructure is required to develop or demo. Queue workers wrap the same `analyzeAndStore` / `runAgent` / `validateBuild` functions.

## Key decisions
- **Storage adapter pattern** keeps the product runnable with $0 infrastructure while the Prisma schema defines the production shape (including `vector(384)` embeddings).
- **Deterministic intelligence before LLM.** Evidence extraction is rule-based and auditable; the LLM only writes presentation code from verified facts.
- **Builds never run generated code in-process.** Validation spawns a short-lived child with an empty-secret environment.
