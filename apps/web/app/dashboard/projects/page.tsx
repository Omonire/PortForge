"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { PageHeader, Panel, Alert, Loading, EmptyState, btnPrimary, Badge } from "@/components/ui";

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

  if (error) return <Alert kind="error">{error}</Alert>;
  if (!projects) return <Loading>Loading project intelligence…</Loading>;

  return (
    <div>
      <PageHeader title="Project intelligence">Structured project profiles built from repository evidence. Verified facts always show their source; inferences are labelled.</PageHeader>
      {projects.length === 0 ? (
        <EmptyState title="No project profiles yet" action={<Link href="/dashboard/repositories" className={`${btnPrimary} inline-block`}>Go to repositories</Link>}>Select a repository to run analysis and extract evidence.</EmptyState>
      ) : (
        <div className="mt-6 space-y-4">
          {projects.map((p) => (
            <Panel key={p.id} className="p-6">
              <h2 className="text-lg font-semibold tracking-tight text-white">{p.name}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-vgray">{p.summary}</p>
              {p.technologies?.length > 0 && (
                <p className="mt-4 flex flex-wrap gap-1.5">{p.technologies.map((t: string) => <Badge key={t} tone="cyan">{t}</Badge>)}</p>
              )}
              <ul className="mt-5 space-y-3 border-t border-vline pt-5">
                {evidence.filter((e) => e.projectId === p.id).map((e) => (
                  <li key={e.id} className="text-sm">
                    <span className="mr-2 align-middle"><Badge tone={e.kind === "VERIFIED_FACT" ? "green" : "amber"}>{KIND_LABEL[e.kind] ?? e.kind}</Badge></span>
                    <span className="text-vgray2">{e.claim}</span>
                    <span className="block pt-1 font-mono text-xs text-vgray">source: {e.source} · confidence {Math.round(e.confidence * 100)}%</span>
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}
