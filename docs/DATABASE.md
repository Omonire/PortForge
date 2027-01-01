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
