"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, setToken } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null);
    try {
      const r = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      setToken(r.token);
      router.push("/dashboard");
    } catch (err) { setError(err instanceof Error ? err.message : "Login failed"); }
    finally { setBusy(false); }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-line bg-white p-8 shadow-sm">
        <p className="text-lg font-bold text-ink">Port<span className="text-primary">Forge</span></p>
        <h1 className="mt-2 text-2xl font-bold text-ink">Welcome back</h1>
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <label className="mt-5 block text-sm font-medium text-ink">Email</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-line px-3 py-2" autoComplete="email" />
        <label className="mt-4 block text-sm font-medium text-ink">Password</label>
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-line px-3 py-2" autoComplete="current-password" />
        <button disabled={busy} className="mt-6 w-full rounded-lg bg-primary py-2.5 font-semibold text-white hover:bg-deep disabled:opacity-60">{busy ? "Logging in…" : "Log in"}</button>
        <p className="mt-4 text-center text-sm text-muted">New here? <Link href="/register" className="font-semibold text-primary">Create an account</Link></p>
      </form>
    </main>
  );
}
