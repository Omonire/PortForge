"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, previewUrl } from "@/lib/api";
import { PageHeader, Panel, Alert, Loading, inputCls, btnPrimary, btnGhost, Badge } from "@/components/ui";

const selectCls = "rounded-md border border-vline bg-black px-3 py-2.5 text-sm text-white outline-none focus:border-vgray";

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

  if (!portfolios) return <Loading>Loading preview…</Loading>;

  return (
    <div>
      <PageHeader title="Preview & publishing">Builds run in an isolated worker with a scrubbed environment — generated code never executes inside the API server.</PageHeader>
      {msg && <Alert kind="success">{msg}</Alert>}
      {error && <Alert kind="error">{error}</Alert>}

      {portfolios.length === 0 ? (
        <Panel className="mt-6 p-6 text-sm text-vgray">No portfolios yet. <Link href="/dashboard/editor" className="font-medium text-white underline underline-offset-4">Generate one in the Editor</Link>.</Panel>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <select value={active?.id ?? ""} onChange={(e) => setActive(portfolios.find((p) => p.id === e.target.value))} className={selectCls} aria-label="Portfolio">
              {portfolios.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.status}</option>)}
            </select>
            <button disabled={busy} onClick={rebuild} className={btnGhost}>{busy ? "Building…" : "Rebuild"}</button>
            <button disabled={busy} onClick={publish} className={btnPrimary}>Publish</button>
            {active && userId && <a href={previewUrl(userId, active.id)} target="_blank" rel="noreferrer" className="text-sm font-medium text-white underline-offset-4 hover:underline">Open live preview ↗</a>}
          </div>

          {active && (
            <div className="mt-4 overflow-hidden rounded-lg border border-vline bg-white">
              <iframe title={`Preview of ${active.name}`} src={previewUrl(userId, active.id)} className="h-[560px] w-full bg-white" sandbox="allow-scripts" />
            </div>
          )}

          <Panel className="mt-6 p-6">
            <h2 className="font-semibold text-white">Build log</h2>
            {builds.length === 0 ? <p className="mt-2 text-sm text-vgray">No builds recorded yet — generation creates the first build automatically.</p> : (
              <div className="mt-4 space-y-4">
                {builds.slice(0, 5).map((b) => (
                  <div key={b.id}>
                    <p className="flex flex-wrap items-center gap-2 text-sm"><Badge tone={b.status === "succeeded" ? "green" : "red"}>{b.status}</Badge> <span className="font-mono text-xs text-vgray">{new Date(b.createdAt).toLocaleString()} · {b.durationMs}ms</span></p>
                    <pre className="mt-2 overflow-x-auto rounded-md border border-vline bg-black p-3.5 font-mono text-xs leading-relaxed text-vgray2">{b.logs}</pre>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-5 text-xs leading-relaxed text-vgray">Beta publishing serves built portfolios at PortForge preview URLs. <span className="font-mono text-vgray2">username.portforge.dev</span> requires purchasing the domain and configuring DNS — deliberately not faked here. See docs/DEPLOYMENT.md.</p>
          </Panel>
        </>
      )}
    </div>
  );
}
