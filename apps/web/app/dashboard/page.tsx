"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { PageHeader, Panel, Alert, Loading, btnPrimary, Badge } from "@/components/ui";

export default function OverviewPage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api("/api/auth/me"), api("/api/github/status"), api("/api/repositories"), api("/api/projects"), api("/api/portfolios"), api("/api/usage")])
      .then(([me, gh, repos, projects, portfolios, usage]) => setData({ me: me.user, gh, repos: repos.repositories, projects: projects.projects, portfolios: portfolios.portfolios, usage }))
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"));
  }, []);

  if (error) return <Alert kind="error">{error}</Alert>;
  if (!data) return <Loading>Loading overview…</Loading>;

  const selected = data.repos.filter((r: any) => r.isSelected).length;
  const analysed = data.repos.filter((r: any) => r.analyzedAt).length;
  const ready = data.portfolios.filter((p: any) => p.status === "ready" || p.status === "published").length;

  const cards = [
    { label: "GitHub", value: data.gh.connected ? `@${data.gh.username}` : "Not connected", href: "/dashboard/github", cta: data.gh.connected ? "Manage connection" : "Connect GitHub", tone: data.gh.connected ? "green" as const : "amber" as const },
    { label: "Repositories", value: `${data.repos.length} discovered · ${selected} selected`, href: "/dashboard/repositories", cta: "Review repositories", tone: "gray" as const },
    { label: "Analysed projects", value: `${analysed} analysed · ${data.projects.length} project profiles`, href: "/dashboard/projects", cta: "View intelligence", tone: "cyan" as const },
    { label: "Portfolios", value: `${data.portfolios.length} total · ${ready} ready`, href: "/dashboard/editor", cta: "Open editor", tone: "gray" as const },
  ];

  return (
    <div>
      <PageHeader title={`Welcome, ${data.me.name.split(" ")[0]}`}>Your portfolio engineering workspace. Everything here reflects your real connected data.</PageHeader>
      <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-vline bg-vline sm:grid-cols-2">
        {cards.map((c) => (
          <section key={c.label} className="bg-panel p-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-widest text-vgray">{c.label}</p>
              <Badge tone={c.tone}>{data.gh.connected || c.label !== "GitHub" ? "live" : "setup"}</Badge>
            </div>
            <p className="mt-3 text-xl font-semibold tracking-tight text-white">{c.value}</p>
            <Link href={c.href} className="mt-3 inline-block text-sm font-medium text-white underline-offset-4 hover:underline">{c.cta} →</Link>
          </section>
        ))}
      </div>
      {!data.gh.connected && (
        <Panel className="mt-6 p-6">
          <h2 className="font-semibold text-white">Step 1: connect GitHub</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-vgray">PortForge discovers your repositories and extracts verifiable evidence. Nothing is generated from invented data.</p>
          <Link href="/dashboard/github" className={`${btnPrimary} mt-4 inline-block`}>Connect GitHub</Link>
        </Panel>
      )}
      {data.gh.connected && selected === 0 && (
        <Panel className="mt-6 p-6">
          <h2 className="font-semibold text-white">Step 2: select repositories</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-vgray">Choose which repositories PortForge should analyse into project profiles.</p>
          <Link href="/dashboard/repositories" className={`${btnPrimary} mt-4 inline-block`}>Select repositories</Link>
        </Panel>
      )}
      <p className="mt-6 font-mono text-xs text-vgray">ai_runs: {data.usage.aiRuns} · metered for the future credit system · beta is free</p>
    </div>
  );
}
