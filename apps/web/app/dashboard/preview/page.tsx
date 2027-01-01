"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, previewUrl } from "@/lib/api";

export default function PreviewPage() {
  const [portfolios, setPortfolios] = useState<any[] | null>(null);
  const [active, setActive] = useState<any>(null);
  const [builds, setBuilds] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState("");

  useEffect(() => {
    api("/api/auth/me").then((r) => setUserId(r.user.id)).catch(() => {});
    api("/api/portfolios").then((r) => { setPortfolios(r.portfolios); if (r.portfolios[0]) setActive(r.portfolios[0]); }).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    if (!active) return;
    api(`/api/portfolios/${active.id}/builds`).then((r) => setBuilds(r.builds)).catch(() => setBuilds([]));
  }, [active]);

  async function rebuild() {
    if (!active) return;
    setBusy(true); setError(null); setMsg(null);
    try {
      const r = await api(`/api/portfolios/${active.id}/build`, { method: "POST" });
      setMsg(`Build ${r.build.status} in ${r.build.durationMs}ms.`);
      const b = await api(`/api/portfolios/${active.id}/builds`);
      setBuilds(b.builds);
    } catch (e) { setError(e instanceof Error ? e.message : "Build failed"); }
    finally { setBusy(false); }
  }

  async function publish() {
    if (!active) return;
    setBusy(true); setError(null); setMsg(null);
    try {
      const r = await api(`/api/portfolios/${active.id}/publish`, { method: "POST" });
      setMsg(`Published via ${r.provider}. ${r.note}`);
    } catch (e) { setError(e instanceof Error ? e.message : "Publish failed"); }
    finally { setBusy(false); }
  }

  if (!portfolios) return <p className="text-muted">Loading preview…</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-ink">Preview &amp; publishing</h1>
      <p className="mt-2 text-muted">Builds run in an isolated worker with a scrubbed environment — generated code never executes inside the API server.</p>
      {msg && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">{msg}</p>}
      {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      {portfolios.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-line bg-white p-6 text-sm text-muted">No portfolios yet. <Link href="/dashboard/editor" className="font-semibold text-primary">Generate one in the Editor</Link>.</p>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <select value={active?.id ?? ""} onChange={(e) => setActive(portfolios.find((p) => p.id === e.target.value))} className="rounded-lg border border-line bg-white px-3 py-2" aria-label="Portfolio">
              {portfolios.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.status}</option>)}
            </select>
            <button disabled={busy} onClick={rebuild} className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-primary disabled:opacity-60">{busy ? "Building…" : "Rebuild"}</button>
            <button disabled={busy} onClick={publish} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-60">Publish</button>
            {active && userId && <a href={previewUrl(userId, active.id)} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:text-deep">Open live preview ↗</a>}
          </div>

          {active && (
            <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
              <iframe title={`Preview of ${active.name}`} src={previewUrl(userId, active.id)} className="h-[560px] w-full bg-white" sandbox="allow-scripts" />
            </div>
          )}

          <section className="mt-6 rounded-2xl border border-line bg-white p-6">
            <h2 className="font-bold text-ink">Build log</h2>
            {builds.length === 0 ? <p className="mt-2 text-sm text-muted">No builds recorded yet — generation creates the first build automatically.</p> : (
              <div className="mt-3 space-y-3">
                {builds.slice(0, 5).map((b) => (
                  <div key={b.id}>
                    <p className="text-sm"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${b.status === "succeeded" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>{b.status}</span> <span className="text-muted">{new Date(b.createdAt).toLocaleString()} · {b.durationMs}ms</span></p>
                    <pre className="mt-1 overflow-x-auto rounded-lg bg-canvas p-3 font-mono text-xs text-ink">{b.logs}</pre>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-4 text-xs leading-relaxed text-muted">Beta publishing serves built portfolios at PortForge preview URLs. <span className="font-mono">username.portforge.dev</span> requires purchasing the domain and configuring DNS — deliberately not faked here. See docs/DEPLOYMENT.md.</p>
          </section>
        </>
      )}
    </div>
  );
}
