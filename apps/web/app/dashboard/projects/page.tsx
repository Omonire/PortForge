"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

const KIND_LABEL: Record<string, string> = {
  VERIFIED_FACT: "Verified fact",
  AI_INTERPRETATION: "AI interpretation",
  USER_PROVIDED: "User-provided",
  UNVERIFIED_ASSUMPTION: "Unverified assumption",
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[] | null>(null);
  const [evidence, setEvidence] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api("/api/projects"), api("/api/evidence")])
      .then(([p, e]) => { setProjects(p.projects); setEvidence(e.evidence); })
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>;
  if (!projects) return <p className="text-muted">Loading project intelligence…</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-ink">Project intelligence</h1>
      <p className="mt-2 max-w-2xl text-muted">Structured project profiles built from repository evidence. Verified facts always show their source; inferences are labelled.</p>
      {projects.length === 0 ? (
        <section className="mt-6 rounded-2xl border border-line bg-white p-8 text-center">
          <p className="font-semibold text-ink">No project profiles yet</p>
          <p className="mt-1 text-sm text-muted">Select a repository to run analysis and extract evidence.</p>
          <Link href="/dashboard/repositories" className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep">Go to repositories</Link>
        </section>
      ) : (
        <div className="mt-6 space-y-4">
          {projects.map((p) => (
            <article key={p.id} className="rounded-2xl border border-line bg-white p-6">
              <h2 className="text-xl font-bold text-ink">{p.name}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.summary}</p>
              {p.technologies?.length > 0 && (
                <p className="mt-3 flex flex-wrap gap-1.5">{p.technologies.map((t: string) => <span key={t} className="rounded-full bg-sky px-2.5 py-1 text-xs font-semibold text-deep">{t}</span>)}</p>
              )}
              <ul className="mt-4 space-y-2 border-t border-line pt-4">
                {evidence.filter((e) => e.projectId === p.id).map((e) => (
                  <li key={e.id} className="text-sm">
                    <span className={`mr-2 rounded-full px-2 py-0.5 text-xs font-semibold ${e.kind === "VERIFIED_FACT" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{KIND_LABEL[e.kind] ?? e.kind}</span>
                    <span className="text-ink">{e.claim}</span>
                    <span className="block pl-1 pt-0.5 text-xs text-muted">Source: {e.source} · confidence {Math.round(e.confidence * 100)}%</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
