"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, setToken } from "@/lib/api";
import { Alert, Field, Logo, btnPrimary, inputCls } from "@/components/ui";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null);
    try {
      const r = await api("/api/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
      setToken(r.token);
      router.push("/dashboard");
    } catch (err) { setError(err instanceof Error ? err.message : "Registration failed"); }
    finally { setBusy(false); }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-base px-4 py-12 font-sans text-white antialiased">
      <div aria-hidden="true" className="blueprint absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[560px] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl" />
      <form onSubmit={submit} className="relative w-full max-w-sm rounded-lg border border-vline bg-panel p-8">
        <Link href="/" aria-label="Back to PortForge home"><Logo /></Link>
        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-white">Create your account</h1>
        <p className="mt-1 text-sm text-vgray">Free beta. Connect GitHub in the next step.</p>
        {error && <Alert kind="error">{error}</Alert>}
        <Field label="Full name">
          <input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} autoComplete="name" placeholder="Ada Lovelace" />
        </Field>
        <Field label="Email">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} autoComplete="email" placeholder="you@example.com" />
        </Field>
        <Field label="Password (8+ characters)">
          <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} autoComplete="new-password" placeholder="••••••••" />
        </Field>
        <button disabled={busy} className={`mt-6 w-full ${btnPrimary}`}>{busy ? "Creating…" : "Create account"}</button>
        <p className="mt-4 text-center text-sm text-vgray">Already have an account? <Link href="/login" className="font-medium text-white underline underline-offset-4 hover:text-vgray2">Log in</Link></p>
      </form>
    </main>
  );
}
