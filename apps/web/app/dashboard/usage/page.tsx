"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader, Panel, Alert, Loading, Badge } from "@/components/ui";

export default function UsagePage() {
  const [usage, setUsage] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { api("/api/usage").then(setUsage).catch((e) => setError(e.message)); }, []);

  if (error) return <Alert kind="error">{error}</Alert>;
  if (!usage) return <Loading>Loading usage…</Loading>;

  const stats = [
    { label: "AI runs", value: String(usage.aiRuns), note: `daily server limit: ${usage.dailyLimit} (enforced at provider layer)` },
    { label: "Usage events", value: String(usage.totalEvents), note: "metered events recorded" },
    { label: "Estimated AI cost", value: `$${usage.estimatedCostUsd.toFixed(4)}`, note: "indicative, from token counts" },
  ];

  return (
    <div className="max-w-3xl">
      <PageHeader title="Usage">Every AI run and publish is metered now, ready for future credits and subscriptions. The beta is free — no payment is processed.</PageHeader>
      <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-vline bg-vline sm:grid-cols-3">
        {stats.map((s) => (
          <section key={s.label} className="bg-panel p-5">
            <p className="font-mono text-xs uppercase tracking-widest text-vgray">{s.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{s.value}</p>
            <p className="mt-1 text-xs text-vgray">{s.note}</p>
          </section>
        ))}
      </div>
      <Panel className="mt-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-semibold text-white">Billing readiness</h2>
          <Badge tone="gray">{usage.billing.status}</Badge>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-vgray">Subscriptions: {usage.billing.subscriptionsEnabled ? "enabled" : "not enabled"}. {usage.billing.note}</p>
      </Panel>
      <Panel className="mt-4 p-6">
        <h2 className="font-semibold text-white">Recent events</h2>
        {usage.events.length === 0 ? <p className="mt-2 text-sm text-vgray">No usage events yet. Generate a portfolio to see metering in action.</p> : (
          <ul className="mt-3 divide-y divide-vline font-mono text-xs text-vgray">
            {[...usage.events].reverse().slice(0, 15).map((e: any) => <li key={e.id} className="flex items-center justify-between gap-3 py-2"><span className="text-vgray2">{e.kind}</span><span>{new Date(e.createdAt).toLocaleString()}</span></li>)}
          </ul>
        )}
      </Panel>
    </div>
  );
}
