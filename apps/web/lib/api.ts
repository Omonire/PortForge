// API resolution order: explicit env -> same-origin (Vercel rewrites proxy /api to the
// API service) -> local dev. On Vercel the web project rewrites /api/* and /preview/*
// to portforge-api.vercel.app, so same-origin works with zero config per deployment.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  (typeof window !== "undefined" && window.location.hostname.endsWith("vercel.app")
    ? window.location.origin
    : "http://localhost:4000");

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("portforge_token");
}
export function setToken(t: string) { localStorage.setItem("portforge_token", t); }
export function clearToken() { localStorage.removeItem("portforge_token"); }

export async function api<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(init.headers ?? {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as any).error ?? `Request failed (${res.status})`);
  return data as T;
}

export const previewUrl = (userId: string, portfolioId: string) => `${API_URL}/preview/${userId}/${portfolioId}/index.html`;
