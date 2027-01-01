# PortForge

**Turn GitHub work into a verifiable developer portfolio.**

PortForge connects to a developer's GitHub account, analyses repositories, extracts evidence-backed engineering details, and generates an editable portfolio website. Its AI assistant can make changes to the actual portfolio source files from natural-language instructions.

> **Trust principle:** PortForge must not invent experience, skills, metrics, or project outcomes. Factual claims should be traceable to repository evidence or clearly labelled as interpretation or user-provided information.

## Product flow

1. Create an account and connect GitHub.
2. Discover public repositories by username, or connect with a read-only token for private repository access.
3. Select repositories for analysis.
4. Review project profiles, detected technologies, and evidence with provenance labels.
5. Generate a portfolio and edit its HTML, CSS, and JavaScript in the editor or with the AI assistant.
6. Build, preview, and publish the portfolio.

## Tech stack

| Area | Technology |
|---|---|
| Web application | Next.js 14, React 18, TypeScript, Tailwind CSS |
| API | Node.js, Express, TypeScript |
| Validation | Zod |
| Authentication | bcrypt password hashing, JWT sessions |
| Data layer | Local file-store adapter; Prisma schema for PostgreSQL + pgvector |
| AI | Provider-independent OpenAI-compatible API, with a labelled local-template fallback |
| Editor | Monaco Editor |
| Testing | Vitest |
| Hosting | Vercel (separate API and web projects) |
| CI | GitHub Actions |

## Repository structure

```text
.
├── apps/
│   ├── api/                 # Express API and Vercel serverless entrypoint
│   └── web/                 # Next.js dashboard
├── docs/                    # Product, architecture, API, security and deployment docs
├── scripts/                 # Smoke-test and project scripts
├── .github/workflows/       # CI checks
├── docker-compose.yml       # Local PostgreSQL/Redis services
├── package.json             # npm workspaces and shared commands
└── package-lock.json
```

## Requirements

- Node.js 20 or newer (CI currently uses Node.js 22)
- npm
- Git

## Run locally

Install dependencies from the repository root:

```bash
npm ci
```

Create a local environment file:

```bash
cp .env.example .env
```

On Windows Command Prompt, use:

```cmd
copy .env.example .env
```

The project has development defaults for local use. Change the placeholder secrets before exposing the API publicly.

Start the API and web app in separate terminals, from the repository root:

```bash
npm run dev:api
npm run dev:web
```

Local URLs:

- Web dashboard: http://localhost:3000
- API: http://localhost:4000
- API health: http://localhost:4000/api/health

## Useful commands

Run these from the repository root:

| Command | Purpose |
|---|---|
| `npm ci` | Install the exact dependencies in the lockfile |
| `npm run dev:api` | Start the API in development mode |
| `npm run dev:web` | Start the Next.js app |
| `npm run typecheck` | Type-check API and web |
| `npm test` | Run API tests with Vitest |
| `npm run build` | Build API and web |
| `npm run smoke` | Run the end-to-end smoke script (requires a running/configured environment) |

## Environment configuration

The complete variable reference is in [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md). Start with `.env.example`.

Important variables:

| Variable | Used by | Notes |
|---|---|---|
| `JWT_SECRET` | API | Use a strong, unique production secret |
| `ENCRYPTION_KEY` | API | Key material used to encrypt stored GitHub tokens |
| `WEB_ORIGIN` | API | Exact public web origin allowed by CORS |
| `DATABASE_URL` | API | PostgreSQL connection string |
| `OPENAI_API_KEY` | API | Optional; without it, the labelled local-template provider is used |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | API | Optional GitHub OAuth application credentials |
| `NEXT_PUBLIC_API_URL` | Web | API base URL; the deployed web project currently uses the PortForge API domain |

Never commit `.env`, production credentials, access tokens, or private keys.

## CI and deployments

GitHub Actions runs the repository checks on pushes to `main` and on pull requests:

1. Install dependencies with `npm ci`.
2. Type-check both workspaces.
3. Run API tests.
4. Build the API and web applications.

Vercel Git integration handles deployment separately:

- `apps/api` is the root directory for the `portforge-api` project.
- `apps/web` is the root directory for the `portforge-web` project.
- Pushes to `main` trigger production deployments; pull requests can receive Vercel preview deployments.

This avoids running a second, competing production deployment from GitHub Actions. Configure Vercel Deployment Checks if production domain promotion must wait for the GitHub Actions checks to pass.

### Production URLs

- Web: https://portforge-web.vercel.app
- API: https://portforge-api.vercel.app
- API health: https://portforge-api.vercel.app/api/health

## Current beta limitations

- **Persistence:** the current deployed API health response reports `local-file-store`. Local file storage on serverless hosting is not durable across instances or deployments. Configure and verify managed PostgreSQL persistence before relying on production user data.
- **AI:** without `OPENAI_API_KEY`, generation uses a deterministic local-template provider. It is intentionally identified as such.
- **GitHub OAuth:** the beta supports username/token connection flows; full signed-state OAuth completion is not yet represented as production-ready.
- **Publishing domains:** portfolio preview publishing is available in the beta. Wildcard `*.portforge.dev` publishing requires domain ownership, DNS configuration, and TLS setup.
- **Billing:** payments are not enabled in the free beta.

See [docs/](docs/) for the [PRD](docs/PRD.md), [architecture](docs/ARCHITECTURE.md), [API](docs/API.md), [database](docs/DATABASE.md), [security](docs/SECURITY.md), [development](docs/DEVELOPMENT.md), [deployment](docs/DEPLOYMENT.md), [environment reference](docs/ENVIRONMENT.md), and [implementation checklist](docs/IMPLEMENTATION.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), run the checks above, and submit changes through a pull request.

## License

MIT.
