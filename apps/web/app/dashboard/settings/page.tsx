"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, clearToken } from "@/lib/api";

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => { api("/api/auth/me").then((r) => { setUser(r.user); setName(r.user.name); }).catch((e) => setError(e.message)); }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null); setMsg(null);
    try { const r = await api("/api/auth/me", { method: "PATCH", body: JSON.stringify({ name }) }); setUser(r.user); setMsg("Profile updated."); }
    catch (e) { setError(e instanceof Error ? e.message : "Update failed"); }
    finally { setBusy(false); }
  }

  async function deleteAccount() {
    setBusy(true);
    try { await api("/api/auth/me", { method: "DELETE" }); clearToken(); router.push("/"); }
    catch (e) { setError(e instanceof Error ? e.message : "Deletion failed"); setBusy(false); }
  }

  if (!user) return <p className="text-muted">Loading settings…</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-ink">Account settings</h1>
      {msg && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">{msg}</p>}
      {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      <form onSubmit={save} className="mt-6 rounded-2xl border border-line bg-white p-6">
        <h2 className="font-bold text-ink">Profile</h2>
        <label className="mt-4 block text-sm font-medium text-ink">Display name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-line px-3 py-2" />
        <label className="mt-4 block text-sm font-medium text-ink">Email</label>
        <input value={user.email} disabled className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-muted" />
        <p className="mt-1 text-xs text-muted">Email changes require re-verification and are not part of the beta.</p>
        <button disabled={busy} className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-60">Save profile</button>
      </form>

      <section className="mt-4 rounded-2xl border border-red-200 bg-white p-6">
        <h2 className="font-bold text-red-700">Danger zone</h2>
        <p className="mt-1 text-sm text-muted">Deleting your account removes your profile, GitHub connection, repositories, projects, evidence and portfolios from PortForge.</p>
        {!confirmDelete ? (
          <button onClick={() => setConfirmDelete(true)} className="mt-4 rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50">Delete account…</button>
        ) : (
          <div className="mt-4 flex gap-2">
            <button disabled={busy} onClick={deleteAccount} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60">Yes, delete everything</button>
            <button onClick={() => setConfirmDelete(false)} className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink">Keep my account</button>
          </div>
        )}
      </section>
    </div>
  );
}
