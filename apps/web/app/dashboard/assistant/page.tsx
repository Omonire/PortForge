"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { PageHeader, Panel, Alert, Loading, EmptyState, inputCls, btnPrimary, btnGhost } from "@/components/ui";

const SUGGESTIONS = [
  "Make the projects section more detailed",
  "Create a professional portfolio focused on my backend engineering work",
  "Add my latest open-source project",
  "Improve the mobile navigation",
  "Change the homepage layout to emphasise projects",
];

const selectCls = "mt-1.5 w-full rounded-md border border-vline bg-black px-3 py-2.5 text-sm text-white outline-none focus:border-vgray";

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

  if (!portfolios) return <Loading>Loading assistant…</Loading>;

  return (
    <div className="max-w-3xl">
      <PageHeader title="AI assistant">Describe a change in plain language. The agent edits the actual portfolio source files and rebuilds — inspect every change in the Editor.</PageHeader>
      {error && <Alert kind="error">{error}</Alert>}

      {portfolios.length === 0 ? (
        <EmptyState title="No portfolio to edit yet" action={<Link href="/dashboard/editor" className={`${btnPrimary} inline-block`}>Generate a portfolio first</Link>} />
      ) : (
        <>
          <label className="mt-6 block text-sm font-medium text-white" htmlFor="assistant-portfolio">Portfolio</label>
          <select id="assistant-portfolio" value={activeId} onChange={(e) => setActiveId(e.target.value)} className={selectCls}>
            {portfolios.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>

          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} disabled={busy} className={`${btnGhost} rounded-full px-3 py-1.5 text-xs`}>{s}</button>)}
          </div>

          <Panel className="mt-4 space-y-4 p-5" aria-live="polite">
            {log.length === 0 && <p className="text-sm text-vgray">Try: “Make the projects section more detailed.”</p>}
            {log.map((m, i) => (
              <div key={i} className={m.role === "You" ? "text-right" : ""}>
                <p className="font-mono text-xs uppercase tracking-widest text-vgray">{m.role}</p>
                <p className={`mt-1.5 inline-block rounded-lg px-3.5 py-2.5 text-left text-sm leading-relaxed ${m.role === "You" ? "bg-white text-black" : "border border-vline bg-black text-vgray2"}`}>{m.text}</p>
              </div>
            ))}
            {busy && <p className="text-sm text-vgray">Agent is editing files and rebuilding…</p>}
          </Panel>

          <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input value={instruction} onChange={(e) => setInstruction(e.target.value)} className={`${inputCls} mt-0`} placeholder="Describe the change…" aria-label="Instruction for the AI agent" />
            <button disabled={busy || !instruction.trim()} className={`${btnPrimary} whitespace-nowrap`}>Apply</button>
          </form>
        </>
      )}
    </div>
  );
}
