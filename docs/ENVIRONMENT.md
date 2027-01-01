# Environment

Copy `.env.example` to `.env`. The app runs locally with built-in development defaults, but every secret below must be changed before any public deployment.

| Variable | Purpose | Default |
|---|---|---|
| `NODE_ENV` | Runtime environment | `development` |
| `API_PORT` / `PORT` | API listen port | `4000` |
| `WEB_ORIGIN` | CORS allow-list for the web app | `http://localhost:3000` |
| `JWT_SECRET` | Session signing secret — **change me** | dev placeholder |
| `ENCRYPTION_KEY` | Key material for encrypting stored GitHub tokens — **change me** | dev placeholder |
| `PORTFORGE_DATA_DIR` | Local store + portfolio files directory | `./data` |
| `DATABASE_URL` | PostgreSQL connection string (production) | unset = local adapter |
| `REDIS_URL` | Redis for queues/rate-limiting (production) | unset = in-process |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | GitHub OAuth app credentials | unset = username/token modes |
| `GITHUB_OAUTH_REDIRECT_URI` | OAuth callback URL | `http://localhost:4000/api/github/callback` |
| `OPENAI_API_KEY` | AI provider key (any OpenAI-compatible endpoint) | unset = local template provider |
| `OPENAI_API_BASE` | Provider base URL | `https://api.openai.com/v1` |
| `PORTFORGE_AI_MODEL` | Chat model name | `gpt-4o-mini` |
| `PORTFORGE_AI_TIMEOUT_MS` | AI request timeout | `30000` |
| `PORTFORGE_AI_MAX_RUNS_PER_DAY` | Per-user daily AI run budget | `20` |
| `NEXT_PUBLIC_API_URL` | Web app → API base URL | `http://localhost:4000` |
