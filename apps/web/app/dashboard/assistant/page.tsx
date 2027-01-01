"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

const SUGGESTIONS = [
  "Make the projects section more detailed",
  "Create a professional portfolio focused on my backend engineering work",
  "Add my latest open-source project",
  "Improve the mobile navigation",
  "Change the homepage layout to emphasise projects",
];

export default function AssistantPage() {
  const [portfolios, setPortfolios] = useState<any[] | null>(null);
  const [activeId, setActiveId] = useState("");
  const [instruction, setInstruction] = useState("");
  const [log, setLog] = useState<{ role: string; text: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api("/api/portfolios").then((r) => { setPortfolios(r.portfolios); if (r.portfolios[0]) setActiveId(r.portfolios[0].id); }).catch((e) => setError(e.message));
  }, []);

  async function send(text?: string) {
    const instr = (text ?? instruction).trim();
    if (!instr || !activeId) return;
    setBusy(true); setError(null);
    setLog((l) => [...l, { role: "You", text: instr }]);
    try {
      const r = await api(`/api/portfolios/${activeId}/edit`, { method: "POST", body: JSON.stringify({ instruction: instr }) });
      setLog((l) => [...l, { role: `PortForge agent (${r.ai.provider})`, text: `${r.ai.summary} Build: ${r.build.status}. Open the Editor to inspect the changed files.` }]);
      setInstruction("");
    } catch (e) { setError(e instanceof Error ? e.message : "Edit failed"); }
    finally { setBusy(false); }
  }

  if (!portfolios) return <p className="text-muted">Loading assistant…</p>;

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-ink">AI assistant</h1>
      <p className="mt-2 text-muted">Describe a change in plain language. The agent edits the actual portfolio source files and rebuilds — inspect every change in the Editor.</p>
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {portfolios.length === 0 ? (
        <section className="mt-6 rounded-2xl border border-line bg-white p-8 text-center">
          <p className="font-semibold text-ink">No portfolio to edit yet</p>
          <Link href="/dashboard/editor" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep">Generate a portfolio first</Link>
        </section>
      ) : (
        <>
          <label className="mt-6 block text-sm font-medium text-ink" htmlFor="assistant-portfolio">Portfolio</label>
          <select id="assistant-portfolio" value={activeId} onChange={(e) => setActiveId(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2">
            {portfolios.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>

          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} disabled={busy} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-primary disabled:opacity-60">{s}</button>)}
          </div>

          <div className="mt-4 space-y-3 rounded-2xl border border-line bg-white p-5" aria-live="polite">
            {log.length === 0 && <p className="text-sm text-muted">Try: “Make the projects section more detailed.”</p>}
            {log.map((m, i) => (
              <div key={i} className={m.role === "You" ? "text-right" : ""}>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">{m.role}</p>
                <p className={`mt-1 inline-block rounded-xl px-3 py-2 text-left text-sm ${m.role === "You" ? "bg-primary text-white" : "bg-canvas text-ink"}`}>{m.text}</p>
              </div>
            ))}
            {busy && <p className="text-sm text-muted">Agent is editing files and rebuilding…</p>}
          </div>

          <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input value={instruction} onChange={(e) => setInstruction(e.target.value)} className="w-full rounded-lg border border-line bg-white px-3 py-2" placeholder="Describe the change…" aria-label="Instruction for the AI agent" />
            <button disabled={busy || !instruction.trim()} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-60">Apply</button>
          </form>
        </>
      )}
    </div>
  );
}
