import { config, usingAiKey } from "../config.js";

/**
 * Provider-independent LLM abstraction.
 * - With OPENAI_API_KEY: calls any OpenAI-compatible endpoint (structured JSON).
 * - Without: deterministic local template provider, explicitly labelled in every
 *   AiRun record and response as provider="local-template". Never silently pretends.
 */
export interface LlmResult { text: string; provider: string; model: string; promptTokens: number; completionTokens: number; estimatedCostUsd: number }

const estTokens = (s: string) => Math.max(1, Math.ceil(s.length / 4));

export async function chatJson(prompt: string, system: string): Promise<LlmResult> {
  if (!usingAiKey) {
    return { text: "", provider: "local-template", model: "local-template-v1", promptTokens: estTokens(prompt), completionTokens: 0, estimatedCostUsd: 0 };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.ai.timeoutMs);
  try {
    const res = await fetch(`${config.ai.baseUrl}/chat/completions`, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.ai.apiKey}` },
      body: JSON.stringify({
        model: config.ai.model, temperature: 0.4, response_format: { type: "json_object" },
        messages: [{ role: "system", content: system }, { role: "user", content: prompt }],
      }),
    });
    if (!res.ok) throw new Error(`AI provider error ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const data = (await res.json()) as any;
    const text = data.choices?.[0]?.message?.content ?? "";
    const promptTokens = data.usage?.prompt_tokens ?? estTokens(prompt);
    const completionTokens = data.usage?.completion_tokens ?? estTokens(text);
    // Indicative list-price estimate for gpt-4o-mini class models; tracking only.
    const estimatedCostUsd = (promptTokens * 0.15 + completionTokens * 0.6) / 1_000_000;
    return { text, provider: "openai-compatible", model: config.ai.model, promptTokens, completionTokens, estimatedCostUsd };
  } finally { clearTimeout(timer); }
}

/** Local embedding: hashed bag-of-words vector (384 dims, mirrors pgvector vector(384) schema). */
export function embed(text: string): number[] {
  const vec = new Array(384).fill(0);
  for (const word of text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)) {
    let h = 0;
    for (const ch of word) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    vec[h % 384] += 1;
  }
  const norm = Math.sqrt(vec.reduce((a, b) => a + b * b, 0)) || 1;
  return vec.map((v) => v / norm);
}

export function cosine(a: number[], b: number[]): number {
  let dot = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) dot += a[i] * b[i];
  return dot;
}
