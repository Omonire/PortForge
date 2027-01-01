// End-to-end smoke: register -> connect public GitHub username -> select repos ->
// analyse (real README/language/release evidence) -> generate -> build -> preview -> edit -> publish.
const BASE = process.env.SMOKE_API ?? "http://localhost:4000";
const GH_USER = process.env.SMOKE_GITHUB_USER ?? "Omonire";
const stamp = Date.now();
const email = `smoke-${stamp}@example.dev`;
let token = "", userId = "";
const log = (...a) => console.log(...a);
async function call(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, { ...opts, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(opts.headers ?? {}) } });
  const text = await res.text();
  let json; try { json = JSON.parse(text); } catch { json = { raw: text.slice(0, 300) }; }
  if (!res.ok) throw new Error(`${opts.method ?? "GET"} ${path} -> ${res.status}: ${JSON.stringify(json).slice(0, 400)}`);
  return json;
}
try {
  log("1) register"); const reg = await call("/api/auth/register", { method: "POST", body: JSON.stringify({ name: "Smoke Tester", email, password: "password-123" }) });
  token = reg.token; userId = reg.user.id; log("   ok user", userId);
  log(`2) connect GitHub username @${GH_USER} (public repos, real GitHub API)`);
  const conn = await call("/api/github/connect-username", { method: "POST", body: JSON.stringify({ username: GH_USER }) });
  log(`   discovered ${conn.repositories} repositories`);
  log("3) select top 3 repos + analyse");
  let repos = (await call("/api/repositories")).repositories;
  const picks = repos.slice(0, 3);
  for (const r of picks) { await call(`/api/repositories/${r.id}/select`, { method: "POST", body: JSON.stringify({ selected: true }) }); log(`   analysed ${r.fullName}`); }
  repos = (await call("/api/repositories")).repositories;
  const projects = (await call("/api/projects")).projects;
  const evidence = (await call("/api/evidence")).evidence;
  log(`   projects=${projects.length} evidence=${evidence.length} verified=${evidence.filter((e) => e.kind === "VERIFIED_FACT").length}`);
  for (const p of projects.slice(0, 3)) log(`   - ${p.name}: ${p.summary.slice(0, 110)} [${p.technologies.join(", ")}]`);
  log("4) generate portfolio"); const gen = await call("/api/portfolios", { method: "POST", body: JSON.stringify({ name: "Smoke Portfolio", instruction: "Create a professional portfolio focused on my engineering work." }) });
  log(`   portfolio=${gen.portfolio.id} build=${gen.build.status} files=${gen.files.join(",")} provider=${gen.ai.provider}`);
  log("5) preview"); const prev = await fetch(`${BASE}/preview/${userId}/${gen.portfolio.id}/index.html`); const html = await prev.text();
  log(`   preview status=${prev.status} contains project=${html.includes(picks[0]?.name ?? "")}`);
  log("6) natural-language edit"); const edit = await call(`/api/portfolios/${gen.portfolio.id}/edit`, { method: "POST", body: JSON.stringify({ instruction: "Make the projects section more detailed" }) });
  log(`   edit build=${edit.build.status} version=v${edit.portfolio.currentVersion} provider=${edit.ai.provider}`);
  log("7) publish"); const pub = await call(`/api/portfolios/${gen.portfolio.id}/publish`, { method: "POST" });
  log(`   published=${pub.ok} provider=${pub.provider}`);
  log("8) usage"); const usage = await call("/api/usage"); log(`   aiRuns=${usage.aiRuns} events=${usage.totalEvents}`);
  log("\nSMOKE OK");
} catch (e) { console.error("\nSMOKE FAILED:", e.message); process.exit(1); }
