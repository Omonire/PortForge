# Deploying PortForge on Vercel

PortForge is a monorepo with two deployable apps. On Vercel, deploy them as **two separate projects** connected to the same GitHub repo (`Omonire/PortForge`):

| Vercel project | Root Directory | What it serves |
|---|---|---|
| `portforge-api` | `apps/api` | Express API as a serverless function (`apps/api/api/index.ts`) |
| `portforge-web` | `apps/web` | Next.js dashboard |

The web app proxies `/api/*` and `/preview/*` to the API project (see `apps/web/vercel.json` rewrites), so the browser only ever talks to one origin. **Important:** if you rename the API project in Vercel, update the destination domain in `apps/web/vercel.json` to match.

## Step-by-step

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. **Add New → Project** → import `Omonire/PortForge`.
   - Set **Root Directory** to `apps/api`.
   - Leave framework as **Other** (the committed `apps/api/vercel.json` handles routing).
   - Name the project **`portforge-api`** (so its URL is `portforge-api.vercel.app`).
3. In the API project → **Settings → Environment Variables**, add:
   ```
   JWT_SECRET=<long random string>
   ENCRYPTION_KEY=<long random string>
   WEB_ORIGIN=https://portforge-web.vercel.app
   DATABASE_URL=<optional — see persistence note>
   OPENAI_API_KEY=<optional — enables LLM generation>
   ```
   Apply to Production (and Preview if you want preview deployments functional).
4. **Deploy** the API project and wait for it to go green.
5. **Add New → Project** again → import the same repo:
   - Set **Root Directory** to `apps/web`.
   - Framework preset: **Next.js** (auto-detected; `apps/web/vercel.json` pins it).
   - Add env var: `NEXT_PUBLIC_API_URL=https://portforge-api.vercel.app`
6. **Deploy** the web project. Open its URL — you should land on the PortForge dashboard.

Every push to `main` now auto-deploys both projects.

## Persistence caveat (read this)

Vercel functions have an **ephemeral filesystem**: the local file-store adapter (`apps/api/data/`) does **not** persist across requests/redeploys, and generated portfolio files under `data/portfolios/` will be lost when a function instance is recycled. For a beta demo this works (register → generate → preview within a session), but for real users you need one of:

- **Postgres:** Vercel Marketplace → Neon/Supabase free tier → set `DATABASE_URL` (schema already in `apps/api/prisma/schema.prisma`), or
- **Blob storage** for generated portfolio files (Vercel Blob) — adapter point is `apps/api/src/builds/builder.ts`.

Until then, treat Vercel deploys as demo-grade for persistence, production-grade for everything else (auth, GitHub sync, AI generation, builds).

## Local development is unchanged

`npm run dev:api` and `npm run dev:web` behave exactly as before; `apps/api/api/index.ts` is only used by Vercel. The root `vercel.json` is provided for anyone who prefers a single-project deploy with the API function at `/api` on the same domain (requires moving the web app to the root — not the recommended layout).

## Deploy both services simultaneously (recommended)

Two committed automations deploy API + Web **in parallel** and keep them connected:

**Option A — GitHub Actions (one push deploys both):** `.github/workflows/deploy-vercel.yml` runs a parallel matrix — one job builds/deploys `apps/api`, another builds/deploys `apps/web` at the same time. One-time setup: create both Vercel projects (`portforge-api`, `portforge-web`), run `vercel link` in each app folder locally to get their project IDs, then add four repo secrets under GitHub → Settings → Secrets → Actions: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_API_PROJECT_ID`, `VERCEL_WEB_PROJECT_ID`. After that, every push to `main` deploys both services simultaneously, and the web app connects to the API through its `/api` + `/preview` rewrites.

**Option B — Local CLI (one command deploys both):** after `npm i -g vercel`, `vercel login`, and `vercel link` in each app folder, run `./scripts/deploy-vercel.sh` — it deploys both services concurrently and prints both live URLs. Use `./scripts/deploy-vercel.sh preview` for preview deployments.

Connection model: the browser only talks to the web origin. `apps/web/vercel.json` rewrites `/api/*` and `/preview/*` to `https://portforge-api.vercel.app`, and the web app's API client resolves the API base as explicit `NEXT_PUBLIC_API_URL` → same-origin on `*.vercel.app` → `http://localhost:4000` locally, so the two services stay connected with no per-deploy URL juggling. If you rename the API project, update the rewrite destination in `apps/web/vercel.json`.

## Persistence (Postgres)

Set `DATABASE_URL` on the **API** project (free Neon/Supabase connection
string) to switch the API from the ephemeral local file store to Postgres.
Without it, data resets on cold starts/redeploys. Verify via
`/api/health` → `"storage":"postgresql","persistent":true`.
Full details: docs/DATABASE.md.
