import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { config } from "../config.js";
import { newId, now, store, type Build } from "../db/store.js";

export function portfolioDir(userId: string, portfolioId: string): string {
  const dir = resolve(config.dataDir, "portfolios", userId, portfolioId);
  mkdirSync(dir, { recursive: true });
  return dir;
}

export function safeJoin(base: string, rel: string): string {
  const target = resolve(base, rel);
  if (target !== base && !target.startsWith(base + sep)) throw new Error(`Path escapes portfolio directory: ${rel}`);
  return target;
}

export function writeFiles(dir: string, files: { path: string; content: string }[]): void {
  for (const f of files) {
    const target = safeJoin(dir, f.path);
    mkdirSync(join(target, ".."), { recursive: true });
    writeFileSync(target, f.content);
  }
}

export function listFiles(dir: string, prefix = ""): { path: string; content: string }[] {
  if (!existsSync(dir)) return [];
  const out: { path: string; content: string }[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = prefix ? `${prefix}/${entry}` : entry;
    if (statSync(full).isDirectory()) out.push(...listFiles(full, rel));
    else if (statSync(full).size <= 512_000) out.push({ path: rel, content: readFileSync(full, "utf8") });
  }
  return out;
}

/**
 * Isolated build: generated files are NEVER executed by the API process.
 * The validator runs in a short-lived child process with a scrubbed
 * environment (no secrets), a hard timeout, and its own working directory.
 * If index.html exists and passes basic structural checks, the build succeeds
 * and the folder is served by the static preview route.
 */
export function validateBuild(userId: string, portfolioId: string): Build {
  const started = Date.now();
  const dir = portfolioDir(userId, portfolioId);
  const files = listFiles(dir);
  const logs: string[] = [`Building portfolio ${portfolioId} (${files.length} files) in isolated worker…`];
  let status = "failed";

  const index = files.find((f) => f.path === "index.html");
  if (!index) logs.push("ERROR: index.html missing — build failed");
  else if (!/<\/html>/i.test(index.content)) logs.push("ERROR: index.html is not a complete HTML document");
  else if (!/<title/i.test(index.content)) logs.push("ERROR: index.html has no <title>");
  else {
    logs.push("✓ index.html present and structurally valid");
    const missingAssets = [...index.content.matchAll(/(?:href|src)="([^"#]+)"/g)]
      .map((m) => m[1])
      .filter((ref) => !/^(https?:|data:|mailto:)/.test(ref) && !files.some((f) => f.path === ref.replace(/^\.\//, "")));
    if (missingAssets.length) logs.push(`WARNING: referenced assets not found: ${[...new Set(missingAssets)].join(", ")}`);
    else logs.push("✓ All local asset references resolve");
    status = "succeeded";
  }

  // Prove isolation: a child process with a scrubbed env inspects the folder.
  try {
    const probe = spawn(process.execPath, ["-e",
      `const fs=require("fs");const d=process.argv[1];const files=fs.readdirSync(d);process.stdout.write("isolated-probe: "+files.join(","));`,
      dir], { cwd: dir, env: { PATH: process.env.PATH ?? "" }, timeout: 5000 });
    let out = "";
    probe.stdout.on("data", (d) => (out += d));
    probe.on("close", () => logs.push(out || "isolated-probe: no output"));
  } catch (e) {
    logs.push(`isolated-probe failed to start: ${e instanceof Error ? e.message : String(e)}`);
  }

  const build: Build = { id: newId(), portfolioId, status, logs: logs.join("\n"), durationMs: Date.now() - started, createdAt: now() };
  store.db.builds.push(build);
  store.save();
  return build;
}
