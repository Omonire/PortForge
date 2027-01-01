# Database

PortForge defines one domain model in two interchangeable stores. The production schema is Prisma + PostgreSQL with pgvector (`apps/api/prisma/schema.prisma`); the local zero-config adapter (`apps/api/src/db/store.ts`) implements identical entities as JSON so the product runs with no infrastructure. Services never depend on storage details.

```mermaid
erDiagram
  User ||--o| GitHubConnection : has
  User ||--o{ Repository : owns
  User ||--o{ Project : owns
  Repository ||--o{ Project : yields
  Project ||--o{ Evidence : supported-by
  Project ||--o{ Embedding : embedded-as
  User ||--o{ Portfolio : owns
  Portfolio ||--o{ Version : snapshots
  Portfolio ||--o{ Build : validated-by
  Portfolio ||--o{ AiRun : generated-by
  User ||--o{ UsageEvent : meters
  User ||--o{ AuditLog : audited-in
```

Key points: GitHub tokens are stored AES-256-GCM encrypted (`encryptedToken`), never plaintext; evidence rows carry `kind`, `source` and `confidence` for provenance; embeddings use `vector(384)` with cosine similarity for context retrieval; `(userId, fullName)` and `(portfolioId, version)` are unique, making re-analysis and versioning idempotent. For production, start Postgres with `docker compose up -d`, set `DATABASE_URL`, then run `npm run db:migrate --workspace=@portforge/api` and `npm run db:seed`.

## Runtime adapters (implemented)

The API picks its store at boot from the environment:

- **No `DATABASE_URL`** → `FileStore`: zero-config local JSON file
  (`PORTFORGE_DATA_DIR/portforge.json`, default `./data`). Perfect for local
  dev and tests.
- **`DATABASE_URL` set** → `PgStore` (`apps/api/src/db/pgStore.ts`): any
  Postgres (Neon, Supabase, RDS…). Tables are created automatically:
  - `portforge_state` — single-row JSONB state (id `main`) mirroring the
    file-store shape exactly, so the service layer is unchanged.
  - `portforge_files` — generated portfolio files (user_id, portfolio_id,
    path, content), so previews survive serverless cold starts.

Writes are debounced (50 ms) and serialized. A readiness middleware awaits
the initial load before serving routes (except `/api/health`, which reports
the real `storage` and `persistent` flags).

Known beta limitations, stated honestly:

- Whole-state JSON in one row is fine at beta scale. Splitting into
  per-entity tables is what `prisma/schema.prisma` (Postgres + pgvector)
  is for — that's the production path.
- Concurrent serverless instances can race on whole-state writes. Acceptable
  for the free beta; the normalized schema removes this.
- The PgStore path requires a real Postgres to exercise; it is not covered
  by the local Vitest suite (which runs on the file store).

### Enabling persistence on Vercel (free)

1. Create a free Postgres: [Neon](https://neon.tech) or
   [Supabase](https://supabase.com) → copy the connection string.
2. Vercel → `portforge-api` project → Settings → Environment Variables →
   add `DATABASE_URL` = that connection string (Production).
3. Redeploy the API project.
4. Verify: `https://portforge-api.vercel.app/api/health` should report
   `"storage":"postgresql","persistent":true`. Accounts and portfolios now
   survive cold starts and redeploys.
