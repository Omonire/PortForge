"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function GithubPage() {
  const [status, setStatus] = useState<any>(null);
  const [username, setUsername] = useState("");
  const [token, setToken] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = () => api("/api/github/status").then(setStatus).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function run(fn: () => Promise<any>, okMsg: string) {
    setBusy(true); setError(null); setMsg(null);
    try { const r = await fn(); setMsg(`${okMsg} — ${r.repositories ?? 0} repositories discovered.`); setToken(""); await load(); }
    catch (e) { setError(e instanceof Error ? e.message : "Failed"); }
    finally { setBusy(false); }
  }

  if (!status) return <p className="text-muted">Loading connection status…</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-ink">Connected accounts</h1>
      <p className="mt-2 text-muted">GitHub is PortForge's first integration. Tokens are encrypted at rest and never shown in your browser.</p>
      {msg && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">{msg}</p>}
      {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      <section className="mt-6 rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">GitHub status</h2>
        {status.connected ? (
          <div className="mt-2 text-sm text-muted">
            <p>Connected as <strong className="text-ink">@{status.username}</strong></p>
            <p className="mt-1">Last synced: {status.lastSyncedAt ? new Date(status.lastSyncedAt).toLocaleString() : "never"}</p>
            <div className="mt-4 flex gap-2">
              <button disabled={busy} onClick={() => run(() => api("/api/github/sync", { method: "POST" }), "Synced")} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-60">Sync repositories</button>
              <button disabled={busy} onClick={() => run(() => api("/api/github/disconnect", { method: "POST" }), "Disconnected")} className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-red-400">Disconnect</button>
            </div>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted">Not connected yet. Choose a method below — both are real GitHub API connections.</p>
        )}
      </section>

      <section className="mt-4 rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">Connect by GitHub username (public repositories)</h2>
        <p className="mt-1 text-sm text-muted">Instant, no credentials. Only public repositories are discoverable this way.</p>
        <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); run(() => api("/api/github/connect-username", { method: "POST", body: JSON.stringify({ username }) }), "Connected"); }}>
          <input value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="your-github-username" className="w-full rounded-lg border border-line px-3 py-2" aria-label="GitHub username" />
          <button disabled={busy} className="whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-60">Connect</button>
        </form>
      </section>

      <section className="mt-4 rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">Connect with a personal access token</h2>
        <p className="mt-1 text-sm text-muted">Create a fine-grained token with read-only repository access at github.com/settings/tokens. It is encrypted server-side (AES-256-GCM) and used only for your syncs.</p>
        <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); run(() => api("/api/github/connect-token", { method: "POST", body: JSON.stringify({ token }) }), "Connected"); }}>
          <input type="password" value={token} onChange={(e) => setToken(e.target.value)} required placeholder="ghp_… or github_pat_…" className="w-full rounded-lg border border-line px-3 py-2 font-mono text-sm" aria-label="GitHub personal access token" autoComplete="off" />
          <button disabled={busy} className="whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-60">Connect</button>
        </form>
        {status.oauthConfigured && status.oauthUrl && (
          <p className="mt-4 text-sm text-muted">OAuth app is configured on this server. <a className="font-semibold text-primary" href={status.oauthUrl}>Authorise with GitHub OAuth</a> (beta servers without OAuth credentials use the methods above).</p>
        )}
      </section>
    </div>
  );
}
