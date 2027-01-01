"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { PageHeader, Panel, Alert, Loading, EmptyState, btnPrimary, btnGhost, Badge } from "@/components/ui";

export default function RepositoriesPage() {
  const [repos, setRepos] = useState<any[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(() => api("/api/repositories").then((r) => setRepos(r.repositories)).catch((e) => setError(e.message)), []);
  useEffect(() => { load(); }, [load]);

  async function toggle(repo: any, selected: boolean) {
    setBusyId(repo.id); setError(null);
    try { await api(`/api/repositories/${repo.id}/select`, { method: "POST", body: JSON.stringify({ selected }) }); await load(); }
    catch (e) { setError(e instanceof Error ? e.message : "Failed"); }
    finally { setBusyId(null); }
  }

  async function analyze(repo: any) {
    setBusyId(repo.id); setError(null);
    try { await api(`/api/repositories/${repo.id}/analyze`, { method: "POST" }); await load(); }
    catch (e) { setError(e instanceof Error ? e.message : "Analysis failed"); }
    finally { setBusyId(null); }
  }

  if (error && !repos) return <Alert kind="error">{error}</Alert>;
  if (!repos) return <Loading>Loading repositories…</Loading>;

  return (
    <div>
      <PageHeader title="Repositories">Select repositories to analyse. Selecting triggers README, language and release analysis into evidence-backed project profiles.</PageHeader>
      {error && <Alert kind="error">{error}</Alert>}
      {repos.length === 0 ? (
        <EmptyState title="No repositories yet" action={<Link href="/dashboard/github" className={`${btnPrimary} inline-block`}>Connect GitHub</Link>}>Connect GitHub to discover your repositories.</EmptyState>
      ) : (
        <Panel className="mt-6 divide-y divide-vline overflow-hidden">
          {repos.map((r) => (
            <article key={r.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <a href={r.url} target="_blank" rel="noreferrer" className="font-mono font-medium text-white hover:underline">{r.fullName}</a>
                    {r.isPrivate && <Badge tone="gray">private</Badge>}
                    {r.isSelected && <Badge tone="green">selected</Badge>}
                    {r.analyzedAt && <Badge tone="cyan">analysed</Badge>}
                  </div>
                  <p className="mt-1.5 text-sm text-vgray">{r.description ?? "No description on GitHub"}</p>
                  <p className="mt-1 font-mono text-xs text-vgray">★ {r.stars} · forks {r.forks}{r.analyzedAt ? ` · analysed ${new Date(r.analyzedAt).toLocaleDateString()}` : " · not analysed"}</p>
                </div>
                <div className="flex gap-2">
                  <button disabled={busyId === r.id} onClick={() => analyze(r)} className={`${btnGhost} px-3 py-2`}>{r.analyzedAt ? "Re-analyse" : "Analyse"}</button>
                  <button disabled={busyId === r.id} onClick={() => toggle(r, !r.isSelected)} className={r.isSelected ? `${btnGhost} px-3 py-2` : `${btnPrimary} px-3 py-2`}>{busyId === r.id ? "Working…" : r.isSelected ? "Selected ✓" : "Select"}</button>
                </div>
              </div>
            </article>
          ))}
        </Panel>
      )}
    </div>
  );
}
