"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { api, clearToken, getToken } from "@/lib/api";
import { Logo } from "@/components/ui";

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

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-base font-sans text-vgray">
        <p className="flex items-center gap-2 text-sm">
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-vcyan" aria-hidden="true" />
          Loading your workspace…
        </p>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-base font-sans text-white antialiased lg:flex">
      <aside className="border-b border-vline bg-black lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-4">
          <Link href="/dashboard" aria-label="PortForge dashboard home"><Logo /></Link>
          <button onClick={() => { clearToken(); router.push("/"); }} className="rounded-md px-2.5 py-1.5 text-sm text-vgray transition hover:bg-panel2 hover:text-white lg:hidden">Log out</button>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 lg:flex-1 lg:flex-col lg:overflow-visible" aria-label="Dashboard">
          {NAV.map((n) => {
            const active = n.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-md px-3 py-2 text-sm transition ${active ? "bg-panel2 font-medium text-white" : "text-vgray hover:bg-panel hover:text-white"}`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden border-t border-vline px-5 py-4 lg:block">
          <p className="truncate text-sm font-medium text-white">{user?.name}</p>
          <p className="truncate text-xs text-vgray">{user?.email}</p>
          <button onClick={() => { clearToken(); router.push("/"); }} className="mt-3 rounded-md border border-vline px-3 py-1.5 text-sm font-medium text-white transition hover:border-vgray hover:bg-panel2">Log out</button>
        </div>
      </aside>
      <div className="lg:pl-64">
        <main className="mx-auto max-w-6xl px-5 py-8 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
