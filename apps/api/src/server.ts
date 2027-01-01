import app from "./app.js";
import { config, usingAiKey } from "./config.js";

app.listen(config.port, () => {
  console.log(`[portforge-api] listening on http://localhost:${config.port}`);
  console.log(`[portforge-api] AI provider: ${usingAiKey ? config.ai.model : "local-template (set OPENAI_API_KEY for LLM generation)"}`);
  console.log(`[portforge-api] Storage: ${config.databaseUrl ? "PostgreSQL configured (local adapter active)" : "local file store (zero-config dev)"}`);
});
