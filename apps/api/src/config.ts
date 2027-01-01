import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadDotEnv(): void {
  for (const p of [resolve(process.cwd(), ".env"), resolve(process.cwd(), "../../.env")]) {
    if (!existsSync(p)) continue;
    for (const line of readFileSync(p, "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
      if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
    }
  }
}
loadDotEnv();

export const config = {
  env: process.env.NODE_ENV ?? "development",
  port: Number(process.env.API_PORT ?? process.env.PORT ?? 4000),
  webOrigin: process.env.WEB_ORIGIN ?? "http://localhost:3000",
  jwtSecret: process.env.JWT_SECRET ?? "dev-only-change-me-at-least-32-chars-long!!",
  encryptionKey: process.env.ENCRYPTION_KEY ?? "dev-only-change-me",
  // Vercel functions: filesystem is ephemeral except /tmp — use it there.
  dataDir: process.env.PORTFORGE_DATA_DIR
    ? resolve(process.cwd(), process.env.PORTFORGE_DATA_DIR)
    : process.env.VERCEL
      ? "/tmp/portforge-data"
      : resolve(process.cwd(), "data"),
  databaseUrl: process.env.DATABASE_URL ?? "",
  redisUrl: process.env.REDIS_URL ?? "",
  github: {
    clientId: process.env.GITHUB_CLIENT_ID ?? "",
    clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
    redirectUri: process.env.GITHUB_OAUTH_REDIRECT_URI ?? "http://localhost:4000/api/github/callback",
  },
  ai: {
    apiKey: process.env.OPENAI_API_KEY ?? "",
    baseUrl: (process.env.OPENAI_API_BASE ?? "https://api.openai.com/v1").replace(/\/$/, ""),
    model: process.env.PORTFORGE_AI_MODEL ?? "gpt-4o-mini",
    timeoutMs: Number(process.env.PORTFORGE_AI_TIMEOUT_MS ?? 30000),
    maxRunsPerDay: Number(process.env.PORTFORGE_AI_MAX_RUNS_PER_DAY ?? 20),
  },
};
export const usingAiKey = Boolean(config.ai.apiKey);
