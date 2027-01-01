"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function UsagePage() {
  const [usage, setUsage] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { api("/api/usage").then(setUsage).catch((e) => setError(e.message)); }, []);

  if (error) return <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>;
  if (!usage) return <p className="text-muted">Loading usage…</p>;

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-ink">Usage</h1>
      <p className="mt-2 text-muted">Every AI run and publish is metered now, ready for future credits and subscriptions. The beta is free — no payment is processed.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <section className="rounded-2xl border border-line bg-white p-5"><p className="text-sm text-muted">AI runs</p><p className="mt-1 text-2xl font-bold text-ink">{usage.aiRuns}</p><p className="text-xs text-muted">daily server limit: {usage.dailyLimit} (enforced at provider layer)</p></section>
        <section className="rounded-2xl border border-line bg-white p-5"><p className="text-sm text-muted">Usage events</p><p className="mt-1 text-2xl font-bold text-ink">{usage.totalEvents}</p></section>
        <section className="rounded-2xl border border-line bg-white p-5"><p className="text-sm text-muted">Estimated AI cost</p><p className="mt-1 text-2xl font-bold text-ink">${usage.estimatedCostUsd.toFixed(4)}</p><p className="text-xs text-muted">indicative, from token counts</p></section>
      </div>
      <section className="mt-4 rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">Billing readiness</h2>
        <p className="mt-1 text-sm text-muted">Status: <strong className="text-ink">{usage.billing.status}</strong>. Subscriptions: {usage.billing.subscriptionsEnabled ? "enabled" : "not enabled"}. {usage.billing.note}</p>
      </section>
      <section className="mt-4 rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">Recent events</h2>
        {usage.events.length === 0 ? <p className="mt-2 text-sm text-muted">No usage events yet. Generate a portfolio to see metering in action.</p> : (
          <ul className="mt-2 space-y-1 text-sm text-muted">
            {[...usage.events].reverse().slice(0, 15).map((e: any) => <li key={e.id}><span className="font-mono text-ink">{e.kind}</span> · {new Date(e.createdAt).toLocaleString()}</li>)}
          </ul>
        )}
      </section>
    </div>
  );
}
