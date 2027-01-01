"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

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

  if (error && !repos) return <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>;
  if (!repos) return <p className="text-muted">Loading repositories…</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-ink">Repositories</h1>
      <p className="mt-2 text-muted">Select repositories to analyse. Selecting triggers README, language and release analysis into evidence-backed project profiles.</p>
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {repos.length === 0 ? (
        <section className="mt-6 rounded-2xl border border-line bg-white p-8 text-center">
          <p className="font-semibold text-ink">No repositories yet</p>
          <p className="mt-1 text-sm text-muted">Connect GitHub to discover your repositories.</p>
          <Link href="/dashboard/github" className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep">Connect GitHub</Link>
        </section>
      ) : (
        <div className="mt-6 space-y-3">
          {repos.map((r) => (
            <article key={r.id} className="rounded-2xl border border-line bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <a href={r.url} target="_blank" rel="noreferrer" className="font-bold text-deep hover:underline">{r.fullName}</a>
                  {r.isPrivate && <span className="ml-2 rounded-full bg-sky px-2 py-0.5 text-xs font-semibold text-deep">private</span>}
                  <p className="mt-1 text-sm text-muted">{r.description ?? "No description on GitHub"}</p>
                  <p className="mt-1 font-mono text-xs text-muted">★ {r.stars} · forks {r.forks}{r.analyzedAt ? ` · analysed ${new Date(r.analyzedAt).toLocaleDateString()}` : " · not analysed"}</p>
                </div>
                <div className="flex gap-2">
                  <button disabled={busyId === r.id} onClick={() => analyze(r)} className="rounded-lg border border-line px-3 py-1.5 text-sm font-medium text-ink hover:border-primary disabled:opacity-60">{r.analyzedAt ? "Re-analyse" : "Analyse"}</button>
                  <button disabled={busyId === r.id} onClick={() => toggle(r, !r.isSelected)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60 ${r.isSelected ? "bg-success" : "bg-primary hover:bg-deep"}`}>{busyId === r.id ? "Working…" : r.isSelected ? "Selected ✓" : "Select"}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
