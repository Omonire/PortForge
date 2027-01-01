import type { ReactNode } from "react";

/**
 * Shared Vercel-system UI primitives for dashboard + auth.
 * Monochrome panels, hairline borders, small radii, white primary actions.
 */

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 text-[17px] font-semibold tracking-tight ${light ? "text-white" : "text-black"}`}>
      <span className={`flex h-7 w-7 items-center justify-center rounded-md ${light ? "bg-white text-black" : "bg-black text-white"}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 L22 20 H2 Z" /></svg>
      </span>
      PortForge
    </span>
  );
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-white">{title}</h1>
      {children && <p className="mt-2 max-w-2xl leading-relaxed text-vgray">{children}</p>}
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-vline bg-panel ${className}`}>{children}</section>;
}

export function Alert({ kind, children }: { kind: "error" | "success"; children: ReactNode }) {
  const styles =
    kind === "error"
      ? "border-red-500/40 bg-red-500/10 text-red-300"
      : "border-vcyan/40 bg-vcyan/10 text-vcyan";
  return (
    <p role={kind === "error" ? "alert" : "status"} className={`mt-4 rounded-md border px-4 py-3 text-sm ${styles}`}>
      {children}
    </p>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-5">
      <label className="block text-sm font-medium text-white">{label}</label>
      {children}
    </div>
  );
}

export const inputCls =
  "mt-1.5 w-full rounded-md border border-vline bg-black px-3 py-2.5 text-[15px] text-white placeholder:text-vgray/60 outline-none transition focus:border-vgray focus:ring-2 focus:ring-white/10";

export const btnPrimary =
  "rounded-md bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:bg-vgray2 disabled:cursor-not-allowed disabled:opacity-50";

export const btnGhost =
  "rounded-md border border-vline px-4 py-2.5 text-sm font-medium text-white transition hover:border-vgray hover:bg-panel2 disabled:cursor-not-allowed disabled:opacity-50";

export const btnDanger =
  "rounded-md border border-red-500/50 px-4 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50";

export function Badge({ tone = "gray", children }: { tone?: "gray" | "cyan" | "green" | "red" | "amber"; children: ReactNode }) {
  const styles: Record<string, string> = {
    gray: "border-vline bg-panel2 text-vgray",
    cyan: "border-vcyan/40 bg-vcyan/10 text-vcyan",
    green: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    red: "border-red-500/40 bg-red-500/10 text-red-300",
    amber: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[tone]}`}>
      {children}
    </span>
  );
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <Panel className="mt-6 p-10 text-center">
      <p className="font-semibold text-white">{title}</p>
      {children && <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-vgray">{children}</p>}
      {action && <div className="mt-5">{action}</div>}
    </Panel>
  );
}

export function Loading({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2 text-sm text-vgray">{children}</p>;
}
