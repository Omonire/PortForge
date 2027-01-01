"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { api, clearToken, getToken } from "@/lib/api";

const NAV = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/github", label: "Connected accounts" },
  { href: "/dashboard/repositories", label: "Repositories" },
  { href: "/dashboard/projects", label: "Project intelligence" },
  { href: "/dashboard/editor", label: "Portfolio editor" },
  { href: "/dashboard/assistant", label: "AI assistant" },
  { href: "/dashboard/preview", label: "Preview & publishing" },
  { href: "/dashboard/usage", label: "Usage" },
  { href: "/dashboard/settings", label: "Account settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getToken()) { router.replace("/login"); return; }
    api("/api/auth/me").then((r) => setUser(r.user)).catch(() => { clearToken(); router.replace("/login"); }).finally(() => setLoading(false));
  }, [router]);

  if (loading) return <main className="flex min-h-screen items-center justify-center text-muted">Loading your workspace…</main>;

  return (
    <div className="min-h-screen lg:flex">
      <aside className="border-b border-line bg-white lg:fixed lg:inset-y-0 lg:w-64 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-4">
          <Link href="/dashboard" className="font-bold text-ink">Port<span className="text-primary">Forge</span></Link>
          <button onClick={() => { clearToken(); router.push("/"); }} className="text-sm text-muted hover:text-deep lg:hidden">Log out</button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 lg:flex-col lg:overflow-visible">
          {NAV.map((n) => {
            const active = n.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-sky text-deep" : "text-muted hover:bg-canvas hover:text-ink"}`}>{n.label}</Link>
            );
          })}
        </nav>
        <div className="hidden px-5 pb-5 lg:block">
          <p className="text-sm font-semibold text-ink">{user?.name}</p>
          <p className="text-xs text-muted">{user?.email}</p>
          <button onClick={() => { clearToken(); router.push("/"); }} className="mt-3 text-sm font-medium text-primary hover:text-deep">Log out</button>
        </div>
      </aside>
      <div className="lg:pl-64"><main className="mx-auto max-w-6xl px-5 py-8">{children}</main></div>
    </div>
  );
}
