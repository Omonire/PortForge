"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";

export default function OverviewPage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api("/api/auth/me"), api("/api/github/status"), api("/api/repositories"), api("/api/projects"), api("/api/portfolios"), api("/api/usage")])
      .then(([me, gh, repos, projects, portfolios, usage]) => setData({ me: me.user, gh, repos: repos.repositories, projects: projects.projects, portfolios: portfolios.portfolios, usage }))
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"));
  }, []);

  if (error) return <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>;
  if (!data) return <p className="text-muted">Loading overview…</p>;

  const selected = data.repos.filter((r: any) => r.isSelected).length;
  const analysed = data.repos.filter((r: any) => r.analyzedAt).length;
  const ready = data.portfolios.filter((p: any) => p.status === "ready" || p.status === "published").length;

  const cards = [
    { label: "GitHub", value: data.gh.connected ? `@${data.gh.username}` : "Not connected", href: "/dashboard/github", cta: data.gh.connected ? "Manage connection" : "Connect GitHub" },
    { label: "Repositories", value: `${data.repos.length} discovered · ${selected} selected`, href: "/dashboard/repositories", cta: "Review repositories" },
    { label: "Analysed projects", value: `${analysed} analysed · ${data.projects.length} project profiles`, href: "/dashboard/projects", cta: "View intelligence" },
    { label: "Portfolios", value: `${data.portfolios.length} total · ${ready} ready`, href: "/dashboard/editor", cta: "Open editor" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-ink">Welcome, {data.me.name.split(" ")[0]}</h1>
      <p className="mt-2 text-muted">Your portfolio engineering workspace. Everything here reflects your real connected data.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <section key={c.label} className="rounded-2xl border border-line bg-white p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">{c.label}</p>
            <p className="mt-2 text-xl font-bold text-ink">{c.value}</p>
            <Link href={c.href} className="mt-3 inline-block text-sm font-semibold text-primary hover:text-deep">{c.cta} →</Link>
          </section>
        ))}
      </div>
      {!data.gh.connected && (
        <section className="mt-6 rounded-2xl border border-primary bg-sky p-6">
          <h2 className="font-bold text-deep">Step 1: connect GitHub</h2>
          <p className="mt-1 text-sm text-deep/80">PortForge discovers your repositories and extracts verifiable evidence. Nothing is generated from invented data.</p>
          <Link href="/dashboard/github" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep">Connect GitHub</Link>
        </section>
      )}
      {data.gh.connected && selected === 0 && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6">
          <h2 className="font-bold text-ink">Step 2: select repositories</h2>
          <p className="mt-1 text-sm text-muted">Choose which repositories PortForge should analyse into project profiles.</p>
          <Link href="/dashboard/repositories" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep">Select repositories</Link>
        </section>
      )}
      <p className="mt-6 text-sm text-muted">AI usage this account: {data.usage.aiRuns} run(s) · metered for the future credit system. Beta is free.</p>
    </div>
  );
}
