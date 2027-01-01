# Implementation Checklist (living document)

Last verified: 2027-01-01 · Repo started empty (no commits); everything below was built and verified in this pass.

## Phase 0 — Repository and architecture ✅
Inspected `Omonire/PortForge` (empty), confirmed stack/runtime (Node 22), chose the storage-adapter pattern (zero-config local + Prisma/Postgres production), documented in ARCHITECTURE.md.

## Phase 1 — Foundation ✅
Monorepo (`apps/api` Express+TS, `apps/web` Next.js 14), Tailwind white/blue design system, auth (bcrypt + JWT, protected routes, profile, deletion), Prisma schema + docker-compose (pgvector/Redis), CI workflow, Vitest harness.

## Phase 2 — GitHub intelligence ✅
OAuth exchange endpoint + username/token connect modes, encrypted token storage, repo discovery/sync/disconnect, README/language/release analysis, framework detection, provenance-tagged evidence, contradiction/missing reporting, idempotent re-analysis.

## Phase 3 — AI intelligence ✅
Provider-independent LLM abstraction (OpenAI-compatible + labelled local template), 384-dim embeddings with cosine context retrieval, structured-output Zod validation with safe fallback, token/cost tracking, timeouts, daily-run budget config.

## Phase 4 — Portfolio generation ✅
Evidence-bound generator producing real `index.html`/`styles.css`/`script.js`, Monaco editor with save, natural-language edit endpoint modifying actual files, version records.

## Phase 5 — Preview and publishing ✅ (beta scope)
Isolated child-process builds with scrubbed env, timeouts, logs; static preview route; publish gated on successful build via preview URLs. `username.portforge.dev` documented as pending domain/DNS — not faked.

## Phase 6 — Product completion ✅ (beta scope)
Full dashboard (overview, accounts, repositories, intelligence, editor, assistant, preview/publishing, usage, settings) with loading/empty/error/success states; usage metering; audit log; security hardening; 10 automated tests passing; full documentation set.

## Verification evidence
- `tsc --noEmit` clean for API and web; Next.js production build succeeds (13 routes).
- Vitest: 4 files, 10 tests passed (crypto round-trip/tamper, intelligence provenance + missing-data honesty, generator + embeddings, API integration incl. build/preview).
- Live smoke (`scripts/smoke.mjs`, real GitHub account @Omonire): 100 repos discovered → 3 analysed (13 evidence items, 12 verified) → portfolio generated (AI provider) → isolated build succeeded → preview 200 → NL edit v2 succeeded → published → usage metered. **SMOKE OK.**

## Remaining / next
Production Postgres migration at scale, signed-state OAuth completion, full version snapshot restore, Redis/BullMQ workers, domain + DNS for subdomains, payments (explicitly deferred). See DEPLOYMENT.md and SECURITY.md limitations.
