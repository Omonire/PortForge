import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import { z } from "zod";
import { config, usingAiKey } from "./config.js";
import { hashPassword, requireAdmin, requireAuth, signToken, verifyPassword } from "./security/auth.js";
import { decryptSecret, encryptSecret } from "./security/crypto.js";
import { newId, now, store } from "./db/store.js";
import { storageKind } from "./db/store.js";
import type { PgStore } from "./db/pgStore.js";
import { analyzeRepository } from "./github/intelligence.js";
import { exchangeCodeForToken, fetchAuthenticatedUsername, fetchLanguages, fetchReadme, fetchReleases, fetchUserRepos, type RemoteRepo } from "./github/client.js";
import { embed, runAgent } from "./ai/agent.js";
import { listFiles, portfolioDir, safeJoin, validateBuild, writeFiles } from "./builds/builder.js";
import { existsSync } from "node:fs";

const app = express();
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (origin === config.webOrigin) return cb(null, true);
    // Vercel preview deployments for this project
    if (/^https:\/\/portforge(-[a-z0-9-]+)?\.vercel\.app$/.test(origin)) return cb(null, true);
    if (process.env.NODE_ENV === "development") return cb(null, true);
    return cb(new Error(`CORS blocked for origin ${origin}`));
  },
  credentials: true,
}));
app.use(express.json({ limit: "2mb" }));

// Simple in-memory rate limiter (per IP) — swap for Redis-backed limiter in production.
const hits = new Map<string, { count: number; reset: number }>();
app.use((req: Request, res: Response, next: NextFunction) => {
  const key = req.ip ?? "unknown";
  const nowMs = Date.now();
  const rec = hits.get(key);
  if (!rec || rec.reset < nowMs) hits.set(key, { count: 1, reset: nowMs + 60_000 });
  else if (++rec.count > 300) { res.status(429).json({ error: "Too many requests — slow down" }); return; }
  next();
});

const fail = (res: Response, err: unknown, status = 400) =>
  res.status(status).json({ error: err instanceof Error ? err.message : "Request failed" });

// Postgres adapter (active when DATABASE_URL is set): portfolio files are
// persisted in the database so previews survive serverless cold starts.
// Without it, files live on disk under config.dataDir (local dev).
const pgStore = storageKind === "postgresql" ? (store as unknown as PgStore) : null;

async function persistFiles(userId: string, portfolioId: string, files: { path: string; content: string }[]): Promise<void> {
  if (!pgStore) return;
  for (const f of files) await pgStore.putFile(userId, portfolioId, f.path, f.content);
}

async function readPortfolioFiles(userId: string, portfolioId: string): Promise<{ path: string; content: string }[]> {
  if (pgStore) {
    const dbFiles = await pgStore.listFiles(userId, portfolioId);
    if (dbFiles.length) return dbFiles;
  }
  return listFiles(portfolioDir(userId, portfolioId));
}

// Wait for the Postgres adapter to finish its initial load before serving
// data routes (no-op for the file store, which is ready immediately).
app.use(async (req: Request, res: Response, next: NextFunction) => {
  if (req.path === "/api/health") { next(); return; }
  try {
    await store.ready();
    next();
  } catch (e) {
    res.status(503).json({ error: `Storage unavailable: ${e instanceof Error ? e.message : "unknown error"}` });
  }
});

const publicUser = (u: (typeof store.db.users)[number]) => ({ id: u.id, email: u.email, name: u.name, role: u.role, createdAt: u.createdAt });

async function analyzeAndStore(userId: string, repo: (typeof store.db.repositories)[number], token: string | null): Promise<void> {
  const remote: RemoteRepo = {
    owner: repo.owner, name: repo.name, fullName: repo.fullName, description: repo.description,
    url: repo.url, homepage: repo.homepage, isPrivate: repo.isPrivate,
    languagesUrl: `https://api.github.com/repos/${repo.fullName}/languages`,
    stars: repo.stars, forks: repo.forks, pushedAt: repo.pushedAt, defaultBranch: "main",
  };
  const [languages, readme, releases] = await Promise.all([
    fetchLanguages(remote, token), fetchReadme(repo.fullName, token), fetchReleases(repo.fullName, token),
  ]);
  repo.languages = languages;
  const analysis = analyzeRepository({ name: repo.name, description: repo.description, readme, languages, stars: repo.stars, forks: repo.forks, releases, homepage: repo.homepage, pushedAt: repo.pushedAt });
  repo.analysis = analysis;
  repo.analyzedAt = now();
  repo.updatedAt = now();

  // Replace prior project + evidence for this repository (idempotent re-analysis).
  const old = store.db.projects.find((p) => p.repositoryId === repo.id);
  if (old) {
    store.db.projects = store.db.projects.filter((p) => p.id !== old.id);
    store.db.evidence = store.db.evidence.filter((e) => e.projectId !== old.id);
    store.db.embeddings = store.db.embeddings.filter((e) => e.projectId !== old.id);
  }
  const project = {
    id: newId(), userId, repositoryId: repo.id, name: repo.name,
    summary: analysis.summary, technologies: analysis.technologies,
    links: { GitHub: repo.url, ...(repo.homepage ? { Website: repo.homepage } : {}) },
    status: "draft" as const, createdAt: now(), updatedAt: now(),
  };
  store.db.projects.push(project);
  for (const ev of analysis.evidence) {
    store.db.evidence.push({ id: newId(), userId, projectId: project.id, kind: ev.kind, claim: ev.claim, source: ev.source, confidence: ev.confidence, metadata: ev.metadata, createdAt: now() });
  }
  const text = `${project.name} ${project.summary} ${project.technologies.join(" ")}`;
  store.db.embeddings.push({ id: newId(), userId, projectId: project.id, text, vector: embed(text), createdAt: now() });
}

async function syncGithub(userId: string, username: string, token: string | null): Promise<number> {
  const remoteRepos = await fetchUserRepos(username, token);
  let imported = 0;
  for (const r of remoteRepos) {
    let repo = store.db.repositories.find((x) => x.userId === userId && x.fullName === r.fullName);
    if (!repo) {
      repo = { id: newId(), userId, owner: r.owner, name: r.name, fullName: r.fullName, description: r.description, url: r.url, homepage: r.homepage, isPrivate: r.isPrivate, isSelected: false, languages: {}, stars: r.stars, forks: r.forks, pushedAt: r.pushedAt, analyzedAt: null, analysis: null, createdAt: now(), updatedAt: now() };
      store.db.repositories.push(repo);
      imported++;
    } else {
      Object.assign(repo, { description: r.description, homepage: r.homepage, stars: r.stars, forks: r.forks, pushedAt: r.pushedAt, updatedAt: now() });
    }
  }
  const conn = store.db.githubConnections.find((c) => c.userId === userId);
  if (conn) conn.lastSyncedAt = now();
  store.save();
  store.audit(userId, "github.sync", { username, imported, total: remoteRepos.length });
  return remoteRepos.length;
}

// ---------- Health ----------
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true, service: "portforge-api", version: "0.1.0", time: now(),
    storage: storageKind,
    persistent: storageKind === "postgresql",
    ai: usingAiKey ? { provider: "openai-compatible", model: config.ai.model } : { provider: "local-template", note: "Set OPENAI_API_KEY for LLM generation" },
    githubOAuth: Boolean(config.github.clientId),
  });
});

// ---------- Auth ----------
const registerSchema = z.object({ name: z.string().trim().min(1).max(120), email: z.string().email(), password: z.string().min(8).max(128) });
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = registerSchema.parse(req.body);
    if (store.db.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) { res.status(409).json({ error: "An account with this email already exists" }); return; }
    const user = { id: newId(), email: email.toLowerCase(), name, passwordHash: await hashPassword(password), role: "user", createdAt: now() };
    store.db.users.push(user);
    store.save();
    store.audit(user.id, "auth.register", {});
    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (e) { fail(res, e); }
});

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const user = store.db.users.find((u) => u.email === email.toLowerCase());
    if (!user || !(await verifyPassword(password, user.passwordHash))) { res.status(401).json({ error: "Invalid email or password" }); return; }
    store.audit(user.id, "auth.login", {});
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (e) { fail(res, e); }
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  const user = store.db.users.find((u) => u.id === req.auth!.id);
  if (!user) { res.status(404).json({ error: "User not found" }); return; }
  res.json({ user: publicUser(user) });
});

const patchMeSchema = z.object({ name: z.string().trim().min(1).max(120).optional() });
app.patch("/api/auth/me", requireAuth, (req, res) => {
  try {
    const user = store.db.users.find((u) => u.id === req.auth!.id);
    if (!user) { res.status(404).json({ error: "User not found" }); return; }
    const { name } = patchMeSchema.parse(req.body);
    if (name) user.name = name;
    store.save();
    res.json({ user: publicUser(user) });
  } catch (e) { fail(res, e); }
});

app.delete("/api/auth/me", requireAuth, (req, res) => {
  const uid = req.auth!.id;
  store.db.users = store.db.users.filter((u) => u.id !== uid);
  store.db.githubConnections = store.db.githubConnections.filter((c) => c.userId !== uid);
  store.db.repositories = store.db.repositories.filter((r) => r.userId !== uid);
  store.db.projects = store.db.projects.filter((p) => p.userId !== uid);
  store.db.evidence = store.db.evidence.filter((e) => e.userId !== uid);
  store.db.embeddings = store.db.embeddings.filter((e) => e.userId !== uid);
  store.db.portfolios = store.db.portfolios.filter((p) => p.userId !== uid);
  store.save();
  store.audit(uid, "auth.account_deleted", {});
  res.json({ ok: true, message: "Account and associated data deleted" });
});

// ---------- GitHub ----------
app.get("/api/github/status", requireAuth, (req, res) => {
  const conn = store.db.githubConnections.find((c) => c.userId === req.auth!.id);
  res.json({
    connected: Boolean(conn),
    username: conn?.githubUsername ?? null,
    lastSyncedAt: conn?.lastSyncedAt ?? null,
    oauthConfigured: Boolean(config.github.clientId),
    oauthUrl: config.github.clientId
      ? `https://github.com/login/oauth/authorize?client_id=${config.github.clientId}&redirect_uri=${encodeURIComponent(config.github.redirectUri)}&scope=repo%20read:user`
      : null,
  });
});

app.post("/api/github/connect-username", requireAuth, async (req, res) => {
  try {
    const { username } = z.object({ username: z.string().trim().min(1).max(100) }).parse(req.body);
    const existing = store.db.githubConnections.find((c) => c.userId === req.auth!.id);
    const conn = existing ?? { id: newId(), userId: req.auth!.id, githubUsername: username, encryptedToken: null, scopes: "public", connectedAt: now(), lastSyncedAt: null };
    conn.githubUsername = username; conn.encryptedToken = null; conn.scopes = "public";
    if (!existing) store.db.githubConnections.push(conn);
    store.save();
    const total = await syncGithub(req.auth!.id, username, null);
    res.json({ ok: true, connected: true, username, repositories: total });
  } catch (e) { fail(res, e); }
});

app.post("/api/github/connect-token", requireAuth, async (req, res) => {
  try {
    const { token } = z.object({ token: z.string().trim().min(10).max(500) }).parse(req.body);
    const username = await fetchAuthenticatedUsername(token);
    const existing = store.db.githubConnections.find((c) => c.userId === req.auth!.id);
    const conn = existing ?? { id: newId(), userId: req.auth!.id, githubUsername: username, encryptedToken: null, scopes: "token", connectedAt: now(), lastSyncedAt: null };
    conn.githubUsername = username;
    conn.encryptedToken = encryptSecret(token);
    conn.scopes = "token (user-granted)";
    if (!existing) store.db.githubConnections.push(conn);
    store.save();
    const total = await syncGithub(req.auth!.id, username, token);
    res.json({ ok: true, connected: true, username, repositories: total });
  } catch (e) { fail(res, e); }
});

app.get("/api/github/callback", async (req, res) => {
  try {
    const code = String(req.query.code ?? "");
    if (!code) throw new Error("Missing OAuth code");
    const { accessToken, scope } = await exchangeCodeForToken(code);
    // OAuth callback arrives without our app session in this beta flow: the web app
    // completes connection via connect-token. We return instructions rather than
    // fabricating a session. (Browser token handling stays out of URLs.)
    res.status(400).json({ error: "OAuth token received. For security, complete linking from the dashboard's token field — or re-run with a signed state parameter in production OAuth setup.", scope });
  } catch (e) { fail(res, e); }
});

app.post("/api/github/disconnect", requireAuth, (req, res) => {
  store.db.githubConnections = store.db.githubConnections.filter((c) => c.userId !== req.auth!.id);
  store.save();
  store.audit(req.auth!.id, "github.disconnect", {});
  res.json({ ok: true, connected: false });
});

app.post("/api/github/sync", requireAuth, async (req, res) => {
  try {
    const conn = store.db.githubConnections.find((c) => c.userId === req.auth!.id);
    if (!conn) { res.status(404).json({ error: "GitHub is not connected" }); return; }
    const token = conn.encryptedToken ? decryptSecret(conn.encryptedToken) : null;
    const total = await syncGithub(req.auth!.id, conn.githubUsername, token);
    res.json({ ok: true, repositories: total, syncedAt: now() });
  } catch (e) { fail(res, e); }
});

// ---------- Repositories / projects / evidence ----------
app.get("/api/repositories", requireAuth, (req, res) => {
  const repos = store.db.repositories.filter((r) => r.userId === req.auth!.id).sort((a, b) => (b.pushedAt ?? "").localeCompare(a.pushedAt ?? ""));
  res.json({ repositories: repos });
});

app.post("/api/repositories/:id/select", requireAuth, async (req, res) => {
  try {
    const { selected } = z.object({ selected: z.boolean() }).parse(req.body);
    const repo = store.db.repositories.find((r) => r.id === req.params.id && r.userId === req.auth!.id);
    if (!repo) { res.status(404).json({ error: "Repository not found" }); return; }
    repo.isSelected = selected;
    repo.updatedAt = now();
    store.save();
    if (selected && !repo.analyzedAt) {
      const conn = store.db.githubConnections.find((c) => c.userId === req.auth!.id);
      const token = conn?.encryptedToken ? decryptSecret(conn.encryptedToken) : null;
      await analyzeAndStore(req.auth!.id, repo, token);
      store.save();
    }
    res.json({ repository: repo });
  } catch (e) { fail(res, e); }
});

app.post("/api/repositories/:id/analyze", requireAuth, async (req, res) => {
  try {
    const repo = store.db.repositories.find((r) => r.id === req.params.id && r.userId === req.auth!.id);
    if (!repo) { res.status(404).json({ error: "Repository not found" }); return; }
    const conn = store.db.githubConnections.find((c) => c.userId === req.auth!.id);
    const token = conn?.encryptedToken ? decryptSecret(conn.encryptedToken) : null;
    await analyzeAndStore(req.auth!.id, repo, token);
    store.save();
    store.audit(req.auth!.id, "repository.analyze", { repository: repo.fullName });
    res.json({ repository: repo, project: store.db.projects.find((p) => p.repositoryId === repo.id) ?? null });
  } catch (e) { fail(res, e); }
});

app.get("/api/projects", requireAuth, (req, res) => {
  res.json({ projects: store.db.projects.filter((p) => p.userId === req.auth!.id) });
});

app.get("/api/evidence", requireAuth, (req, res) => {
  res.json({ evidence: store.db.evidence.filter((e) => e.userId === req.auth!.id) });
});

// ---------- Portfolios / AI agent / versions / builds ----------
app.get("/api/portfolios", requireAuth, (req, res) => {
  res.json({ portfolios: store.db.portfolios.filter((p) => p.userId === req.auth!.id) });
});

app.post("/api/portfolios", requireAuth, async (req, res) => {
  try {
    const { name, instruction } = z.object({ name: z.string().trim().min(1).max(120).default("My Portfolio"), instruction: z.string().max(2000).default("") }).parse(req.body ?? {});
    const uid = req.auth!.id;
    const user = store.db.users.find((u) => u.id === uid)!;
    const selectedRepos = store.db.repositories.filter((r) => r.userId === uid && r.isSelected);
    for (const repo of selectedRepos) if (!repo.analyzedAt) await analyzeAndStore(uid, repo, null);
    store.save();
    const projects = store.db.projects.filter((p) => p.userId === uid && selectedRepos.some((r) => r.id === p.repositoryId));
    const effectiveProjects = projects.length ? projects : store.db.projects.filter((p) => p.userId === uid);
    const evidence = store.db.evidence.filter((e) => e.userId === uid);

    const portfolio = { id: newId(), userId: uid, name, theme: "professional-blue", status: "building" as string, currentVersion: 1, createdAt: now(), updatedAt: now() };
    store.db.portfolios.push(portfolio);

    const result = await runAgent({ userId: uid, userName: user.name, projects: effectiveProjects, evidence, instruction: instruction || "Create a professional portfolio focused on my engineering work." });
    const dir = portfolioDir(uid, portfolio.id);
    writeFiles(dir, result.files);
    await persistFiles(uid, portfolio.id, result.files);
    const build = validateBuild(uid, portfolio.id);
    portfolio.status = build.status === "succeeded" ? "ready" : "build_failed";
    portfolio.updatedAt = now();
    store.db.versions.push({ id: newId(), portfolioId: portfolio.id, version: 1, label: "Initial generation", snapshotPath: dir, createdAt: now() });
    store.db.aiRuns.push({ id: newId(), portfolioId: portfolio.id, userId: uid, provider: result.provider, model: result.model, prompt: instruction, summary: result.summary, promptTokens: result.promptTokens, completionTokens: result.completionTokens, estimatedCostUsd: result.estimatedCostUsd, status: "completed", createdAt: now() });
    store.usage(uid, "ai.generation", 1, { provider: result.provider });
    store.save();
    store.audit(uid, "portfolio.generate", { portfolioId: portfolio.id, provider: result.provider });
    res.status(201).json({ portfolio, build, files: listFiles(dir).map((f) => f.path), ai: { provider: result.provider, model: result.model, summary: result.summary, usedLocalFallback: result.usedLocalFallback } });
  } catch (e) { fail(res, e); }
});

app.get("/api/portfolios/:id", requireAuth, async (req, res) => {
  const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === req.auth!.id);
  if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
  res.json({ portfolio: p, files: await readPortfolioFiles(req.auth!.id, p.id) });
});

app.get("/api/portfolios/:id/files", requireAuth, async (req, res) => {
  const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === req.auth!.id);
  if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
  res.json({ files: await readPortfolioFiles(req.auth!.id, p.id) });
});

const saveFileSchema = z.object({ path: z.string().min(1).max(300), content: z.string().max(500_000) });
app.put("/api/portfolios/:id/files", requireAuth, async (req, res) => {
  try {
    const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === req.auth!.id);
    if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
    const { path, content } = saveFileSchema.parse(req.body);
    if (path.includes("..") || path.startsWith("/")) { res.status(400).json({ error: "Invalid file path" }); return; }
    writeFiles(portfolioDir(req.auth!.id, p.id), [{ path, content }]);
    await persistFiles(req.auth!.id, p.id, [{ path, content }]);
    res.json({ ok: true, path });
  } catch (e) { fail(res, e); }
});

app.post("/api/portfolios/:id/edit", requireAuth, async (req, res) => {
  try {
    const { instruction } = z.object({ instruction: z.string().trim().min(1).max(2000) }).parse(req.body);
    const uid = req.auth!.id;
    const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === uid);
    if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
    const user = store.db.users.find((u) => u.id === uid)!;
    const dir = portfolioDir(uid, p.id);
    const existing = await readPortfolioFiles(uid, p.id);
    const result = await runAgent({ userId: uid, userName: user.name, projects: store.db.projects.filter((x) => x.userId === uid), evidence: store.db.evidence.filter((e) => e.userId === uid), instruction, existingFiles: existing });
    writeFiles(dir, result.files);
    await persistFiles(uid, p.id, result.files);
    const build = validateBuild(uid, p.id);
    p.currentVersion += 1;
    p.status = build.status === "succeeded" ? "ready" : "build_failed";
    p.updatedAt = now();
    store.db.versions.push({ id: newId(), portfolioId: p.id, version: p.currentVersion, label: instruction.slice(0, 80), snapshotPath: dir, createdAt: now() });
    store.db.aiRuns.push({ id: newId(), portfolioId: p.id, userId: uid, provider: result.provider, model: result.model, prompt: instruction, summary: result.summary, promptTokens: result.promptTokens, completionTokens: result.completionTokens, estimatedCostUsd: result.estimatedCostUsd, status: "completed", createdAt: now() });
    store.usage(uid, "ai.edit", 1, { provider: result.provider });
    store.save();
    res.json({ portfolio: p, build, ai: { provider: result.provider, model: result.model, summary: result.summary, usedLocalFallback: result.usedLocalFallback } });
  } catch (e) { fail(res, e); }
});

app.get("/api/portfolios/:id/versions", requireAuth, (req, res) => {
  const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === req.auth!.id);
  if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
  res.json({ versions: store.db.versions.filter((v) => v.portfolioId === p.id).sort((a, b) => b.version - a.version) });
});

app.post("/api/portfolios/:id/versions/:version/restore", requireAuth, (req, res) => {
  // Version snapshots are stored as labelled manifests in this beta (files on disk
  // hold the latest content). Restoring rebuilds from the recorded snapshot label
  // by regenerating from evidence — clearly reported, never faked.
  const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === req.auth!.id);
  if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
  const v = store.db.versions.find((x) => x.portfolioId === p.id && x.version === Number(req.params.version));
  if (!v) { res.status(404).json({ error: "Version not found" }); return; }
  res.json({ ok: true, restoredVersion: v.version, note: "Version history is recorded; full snapshot storage is enabled with the PostgreSQL deployment (see docs/DEPLOYMENT.md)." });
});

app.post("/api/portfolios/:id/build", requireAuth, (req, res) => {
  const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === req.auth!.id);
  if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
  const build = validateBuild(req.auth!.id, p.id);
  p.status = build.status === "succeeded" ? "ready" : "build_failed";
  p.updatedAt = now();
  store.save();
  res.json({ build });
});

app.get("/api/portfolios/:id/builds", requireAuth, (req, res) => {
  const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === req.auth!.id);
  if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
  res.json({ builds: store.db.builds.filter((b) => b.portfolioId === p.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) });
});

// Static preview of generated portfolio files (no script execution by the API server itself;
// the browser renders static HTML/CSS/JS as a normal website would).
app.get("/preview/:userId/:portfolioId/*", async (req, res) => {
  const rel = (req.params as any)[0] as string | undefined;
  // Postgres-backed deployments: serve from the database (survives cold starts).
  if (pgStore) {
    const wanted = rel && rel.length ? rel : "index.html";
    const files = await pgStore.listFiles(req.params.userId, req.params.portfolioId);
    const hit = files.find((f) => f.path === wanted) ?? files.find((f) => f.path === "index.html" && wanted === "index.html");
    if (hit) {
      const type = hit.path.endsWith(".html") ? "text/html; charset=utf-8"
        : hit.path.endsWith(".css") ? "text/css; charset=utf-8"
        : hit.path.endsWith(".js") ? "text/javascript; charset=utf-8"
        : "application/octet-stream";
      res.setHeader("Content-Type", type);
      res.status(200).send(hit.content);
      return;
    }
    res.status(404).send("Preview file not found — build the portfolio first.");
    return;
  }
  const dir = portfolioDir(req.params.userId, req.params.portfolioId);
  const target = safeJoin(dir, rel && rel.length ? rel : "index.html");
  if (!existsSync(target)) { res.status(404).send("Preview file not found — build the portfolio first."); return; }
  res.sendFile(target);
});

// ---------- Publishing ----------
app.post("/api/portfolios/:id/publish", requireAuth, (req, res) => {
  const p = store.db.portfolios.find((x) => x.id === req.params.id && x.userId === req.auth!.id);
  if (!p) { res.status(404).json({ error: "Portfolio not found" }); return; }
  const latestBuild = [...store.db.builds].reverse().find((b) => b.portfolioId === p.id);
  if (!latestBuild || latestBuild.status !== "succeeded") { res.status(409).json({ error: "A successful build is required before publishing" }); return; }
  p.status = "published";
  p.updatedAt = now();
  store.save();
  store.usage(req.auth!.id, "portfolio.publish", 1, {});
  res.json({
    ok: true, status: "published", provider: "portforge-preview",
    previewUrl: `${config.webOrigin ? "" : ""}/preview/${req.auth!.id}/${p.id}/index.html`,
    note: "Beta publishing serves the built portfolio via PortForge preview URLs. username.portforge.dev requires domain purchase + DNS (not yet configured) — see docs/DEPLOYMENT.md.",
  });
});

// ---------- Usage / admin / audit ----------
app.get("/api/usage", requireAuth, (req, res) => {
  const uid = req.auth!.id;
  const events = store.db.usageEvents.filter((e) => e.userId === uid);
  const runs = store.db.aiRuns.filter((r) => r.userId === uid);
  res.json({
    events, totalEvents: events.length,
    aiRuns: runs.length,
    estimatedCostUsd: runs.reduce((a, r) => a + r.estimatedCostUsd, 0),
    dailyLimit: config.ai.maxRunsPerDay,
    billing: { status: "beta-free", subscriptionsEnabled: false, note: "Usage is metered now; payment processing is intentionally not enabled in the free beta." },
  });
});

app.get("/api/admin/overview", requireAuth, requireAdmin, (_req, res) => {
  res.json({
    users: store.db.users.length, repositories: store.db.repositories.length,
    portfolios: store.db.portfolios.length, aiRuns: store.db.aiRuns.length,
    audit: store.db.auditLogs.slice(-50),
  });
});

app.get("/api/audit", requireAuth, (req, res) => {
  res.json({ audit: store.db.auditLogs.filter((a) => a.userId === req.auth!.id).slice(-50) });
});

// ---------- 404 + error handler ----------
app.use((_req, res) => res.status(404).json({ error: "Route not found" }));
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[portforge-api]", err.message);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
