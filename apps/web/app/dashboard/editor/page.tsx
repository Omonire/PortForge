"use client";
import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { api } from "@/lib/api";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false, loading: () => <p className="p-4 text-muted">Loading code editor…</p> });

const langFor = (p: string) => (p.endsWith(".html") ? "html" : p.endsWith(".css") ? "css" : p.endsWith(".js") ? "javascript" : "plaintext");

export default function EditorPage() {
  const [portfolios, setPortfolios] = useState<any[] | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [files, setFiles] = useState<{ path: string; content: string }[]>([]);
  const [selected, setSelected] = useState("");
  const [draft, setDraft] = useState("");
  const [dirty, setDirty] = useState(false);
  const [versions, setVersions] = useState<any[]>([]);
  const [name, setName] = useState("My Portfolio");
  const [instruction, setInstruction] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadPortfolios = useCallback(() => api("/api/portfolios").then((r) => { setPortfolios(r.portfolios); if (!activeId && r.portfolios[0]) setActiveId(r.portfolios[0].id); }).catch((e) => setError(e.message)), [activeId]);

  useEffect(() => { loadPortfolios(); }, [loadPortfolios]);

  useEffect(() => {
    if (!activeId) return;
    api(`/api/portfolios/${activeId}/files`).then((r) => {
      setFiles(r.files);
      if (r.files[0]) { setSelected(r.files[0].path); setDraft(r.files[0].content); }
      setDirty(false);
    }).catch((e) => setError(e.message));
    api(`/api/portfolios/${activeId}/versions`).then((r) => setVersions(r.versions)).catch(() => setVersions([]));
  }, [activeId]);

  function selectFile(path: string) {
    const f = files.find((x) => x.path === path);
    if (f) { setSelected(path); setDraft(f.content); setDirty(false); }
  }

  async function save() {
    if (!activeId) return;
    setBusy(true); setError(null); setMsg(null);
    try {
      await api(`/api/portfolios/${activeId}/files`, { method: "PUT", body: JSON.stringify({ path: selected, content: draft }) });
      setFiles((fs) => fs.map((f) => (f.path === selected ? { ...f, content: draft } : f)));
      setDirty(false);
      setMsg(`Saved ${selected}. Rebuild from Preview & publishing to validate.`);
    } catch (e) { setError(e instanceof Error ? e.message : "Save failed"); }
    finally { setBusy(false); }
  }

  async function generate() {
    setBusy(true); setError(null); setMsg(null);
    try {
      const r = await api("/api/portfolios", { method: "POST", body: JSON.stringify({ name, instruction }) });
      setActiveId(r.portfolio.id);
      setMsg(`Generated "${r.portfolio.name}" (${r.ai.provider}) — build ${r.build.status}. ${r.ai.summary}`);
      await loadPortfolios();
    } catch (e) { setError(e instanceof Error ? e.message : "Generation failed"); }
    finally { setBusy(false); }
  }

  if (!portfolios) return <p className="text-muted">Loading editor…</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-ink">Portfolio editor</h1>
      <p className="mt-2 text-muted">Generate a portfolio from your selected repositories, then inspect and edit the real source files.</p>
      {msg && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">{msg}</p>}
      {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      <section className="mt-6 rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">Generate a portfolio</h2>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input value={name} onChange={(e) => setName(e.target.value)} className="rounded-lg border border-line px-3 py-2" placeholder="Portfolio name" aria-label="Portfolio name" />
          <input value={instruction} onChange={(e) => setInstruction(e.target.value)} className="w-full rounded-lg border border-line px-3 py-2" placeholder='e.g. "Create a professional portfolio focused on my backend work"' aria-label="Generation instruction" />
          <button disabled={busy} onClick={generate} className="whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-60">{busy ? "Generating…" : "Generate"}</button>
        </div>
        <p className="mt-2 text-xs text-muted">Uses selected repositories (or all analysed projects). Without an AI provider key on the server, the clearly-labelled local generator runs.</p>
      </section>

      {portfolios.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-line bg-white p-6 text-sm text-muted">No portfolios yet — generate one above. Tip: <Link className="font-semibold text-primary" href="/dashboard/repositories">select repositories first</Link> for evidence-backed content.</p>
      ) : (
        <section className="mt-4 grid gap-4 lg:grid-cols-[220px_1fr]">
          <div className="rounded-2xl border border-line bg-white p-4">
            <label className="text-xs font-semibold uppercase tracking-wide text-muted" htmlFor="portfolio-select">Portfolio</label>
            <select id="portfolio-select" value={activeId ?? ""} onChange={(e) => setActiveId(e.target.value)} className="mt-1 w-full rounded-lg border border-line px-2 py-2 text-sm">
              {portfolios.map((p) => <option key={p.id} value={p.id}>{p.name} (v{p.currentVersion})</option>)}
            </select>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">Files</p>
            <ul className="mt-1 space-y-1">
              {files.map((f) => (
                <li key={f.path}><button onClick={() => selectFile(f.path)} className={`w-full rounded-lg px-2 py-1.5 text-left font-mono text-xs ${selected === f.path ? "bg-sky text-deep" : "text-muted hover:bg-canvas"}`}>{f.path}</button></li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">Versions</p>
            <ul className="mt-1 space-y-1 text-xs text-muted">
              {versions.map((v) => <li key={v.id}>v{v.version} — {v.label || "Snapshot"} <span className="text-muted/70">({new Date(v.createdAt).toLocaleString()})</span></li>)}
            </ul>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="flex items-center justify-between border-b border-line px-4 py-2">
              <span className="font-mono text-xs text-muted">{selected}{dirty ? " · unsaved changes" : ""}</span>
              <button disabled={busy || !dirty} onClick={save} className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-deep disabled:opacity-50">Save file</button>
            </div>
            <MonacoEditor height="480px" language={langFor(selected)} value={draft} onChange={(v) => { setDraft(v ?? ""); setDirty(true); }} options={{ minimap: { enabled: false }, fontSize: 13, automaticLayout: true }} />
          </div>
        </section>
      )}
    </div>
  );
}
