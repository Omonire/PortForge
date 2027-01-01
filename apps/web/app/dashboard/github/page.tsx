"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader, Panel, Alert, Loading, inputCls, btnPrimary, btnGhost, btnDanger, Badge } from "@/components/ui";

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

  if (!status) return <Loading>Loading connection status…</Loading>;

  return (
    <div className="max-w-2xl">
      <PageHeader title="Connected accounts">GitHub is PortForge's first integration. Tokens are encrypted at rest and never shown in your browser.</PageHeader>
      {msg && <Alert kind="success">{msg}</Alert>}
      {error && <Alert kind="error">{error}</Alert>}

      <Panel className="mt-6 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-white">GitHub status</h2>
          <Badge tone={status.connected ? "green" : "amber"}>{status.connected ? "connected" : "not connected"}</Badge>
        </div>
        {status.connected ? (
          <div className="mt-3 text-sm text-vgray">
            <p>Connected as <strong className="font-mono text-white">@{status.username}</strong></p>
            <p className="mt-1.5 font-mono text-xs">last_synced: {status.lastSyncedAt ? new Date(status.lastSyncedAt).toLocaleString() : "never"}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button disabled={busy} onClick={() => run(() => api("/api/github/sync", { method: "POST" }), "Synced")} className={btnPrimary}>Sync repositories</button>
              <button disabled={busy} onClick={() => run(() => api("/api/github/disconnect", { method: "POST" }), "Disconnected")} className={btnDanger}>Disconnect</button>
            </div>
          </div>
        ) : (
          <p className="mt-2 text-sm leading-relaxed text-vgray">Not connected yet. Choose a method below — both are real GitHub API connections.</p>
        )}
      </Panel>

      <Panel className="mt-4 p-6">
        <h2 className="font-semibold text-white">Connect by GitHub username</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-vgray">Instant, no credentials. Only public repositories are discoverable this way.</p>
        <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); run(() => api("/api/github/connect-username", { method: "POST", body: JSON.stringify({ username }) }), "Connected"); }}>
          <input value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="your-github-username" className={`${inputCls} mt-0`} aria-label="GitHub username" />
          <button disabled={busy} className={`${btnPrimary} whitespace-nowrap`}>Connect</button>
        </form>
      </Panel>

      <Panel className="mt-4 p-6">
        <h2 className="font-semibold text-white">Connect with a personal access token</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-vgray">Create a fine-grained token with read-only repository access at github.com/settings/tokens. It is encrypted server-side (AES-256-GCM) and used only for your syncs.</p>
        <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); run(() => api("/api/github/connect-token", { method: "POST", body: JSON.stringify({ token }) }), "Connected"); }}>
          <input type="password" value={token} onChange={(e) => setToken(e.target.value)} required placeholder="ghp_… or github_pat_…" className={`${inputCls} mt-0 font-mono`} aria-label="GitHub personal access token" autoComplete="off" />
          <button disabled={busy} className={`${btnPrimary} whitespace-nowrap`}>Connect</button>
        </form>
        {status.oauthConfigured && status.oauthUrl && (
          <p className="mt-4 text-sm text-vgray">OAuth app is configured on this server. <a className="font-medium text-white underline underline-offset-4" href={status.oauthUrl}>Authorise with GitHub OAuth</a> (beta servers without OAuth credentials use the methods above).</p>
        )}
      </Panel>
    </div>
  );
}
