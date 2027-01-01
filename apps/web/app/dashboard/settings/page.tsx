"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, clearToken } from "@/lib/api";
import { PageHeader, Panel, Alert, Loading, Field, inputCls, btnPrimary, btnGhost, btnDanger } from "@/components/ui";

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

  if (!user) return <Loading>Loading settings…</Loading>;

  return (
    <div className="max-w-2xl">
      <PageHeader title="Account settings" />
      {msg && <Alert kind="success">{msg}</Alert>}
      {error && <Alert kind="error">{error}</Alert>}

      <form onSubmit={save} className="mt-6">
        <Panel className="p-6">
          <h2 className="font-semibold text-white">Profile</h2>
          <Field label="Display name">
            <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
          </Field>
          <Field label="Email">
            <input value={user.email} disabled className={`${inputCls} cursor-not-allowed bg-panel2 text-vgray`} />
          </Field>
          <p className="mt-2 text-xs text-vgray">Email changes require re-verification and are not part of the beta.</p>
          <button disabled={busy} className={`${btnPrimary} mt-5`}>Save profile</button>
        </Panel>
      </form>

      <Panel className="mt-4 border-red-500/40 p-6">
        <h2 className="font-semibold text-red-300">Danger zone</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-vgray">Deleting your account removes your profile, GitHub connection, repositories, projects, evidence and portfolios from PortForge.</p>
        {!confirmDelete ? (
          <button onClick={() => setConfirmDelete(true)} className={`${btnDanger} mt-4`}>Delete account…</button>
        ) : (
          <div className="mt-4 flex flex-wrap gap-2">
            <button disabled={busy} onClick={deleteAccount} className="rounded-md bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-500 disabled:opacity-50">Yes, delete everything</button>
            <button onClick={() => setConfirmDelete(false)} className={btnGhost}>Keep my account</button>
          </div>
        )}
      </Panel>
    </div>
  );
}
