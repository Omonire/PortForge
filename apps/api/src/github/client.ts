import { config } from "../config.js";

/** Provider-agnostic GitHub integration layer (GitLab/Bitbucket can implement the same shape later). */
export interface RemoteRepo {
  owner: string; name: string; fullName: string; description: string | null;
  url: string; homepage: string | null; isPrivate: boolean;
  languagesUrl: string; stars: number; forks: number; pushedAt: string | null; defaultBranch: string;
}

const ghHeaders = (token?: string | null) => ({
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

export async function exchangeCodeForToken(code: string): Promise<{ accessToken: string; scope: string }> {
  if (!config.github.clientId || !config.github.clientSecret) throw new Error("GitHub OAuth is not configured on this server (set GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET). Use username or token connection instead.");
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: config.github.clientId, client_secret: config.github.clientSecret, code, redirect_uri: config.github.redirectUri }),
  });
  const data = (await res.json()) as { access_token?: string; scope?: string; error_description?: string };
  if (!data.access_token) throw new Error(data.error_description ?? "GitHub OAuth exchange failed");
  return { accessToken: data.access_token, scope: data.scope ?? "" };
}

export async function fetchUserRepos(username: string, token?: string | null): Promise<RemoteRepo[]> {
  const url = token
    ? "https://api.github.com/user/repos?per_page=100&sort=pushed&affiliation=owner,collaborator,organization_member"
    : `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`;
  const res = await fetch(url, { headers: ghHeaders(token) });
  if (res.status === 404) throw new Error(`GitHub user "${username}" not found`);
  if (!res.ok) throw new Error(`GitHub API error ${res.status}: ${await res.text().then((t) => t.slice(0, 200))}`);
  const rows = (await res.json()) as any[];
  return rows.map((r) => ({
    owner: r.owner.login, name: r.name, fullName: r.full_name,
    description: r.description ?? null, url: r.html_url, homepage: r.homepage || null,
    isPrivate: Boolean(r.private), languagesUrl: r.languages_url,
    stars: r.stargazers_count ?? 0, forks: r.forks_count ?? 0,
    pushedAt: r.pushed_at ?? null, defaultBranch: r.default_branch ?? "main",
  }));
}

export async function fetchLanguages(repo: RemoteRepo, token?: string | null): Promise<Record<string, number>> {
  try {
    const res = await fetch(repo.languagesUrl, { headers: ghHeaders(token) });
    if (!res.ok) return {};
    return (await res.json()) as Record<string, number>;
  } catch { return {}; }
}

export async function fetchReadme(fullName: string, token?: string | null): Promise<string> {
  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}/readme`, { headers: { ...ghHeaders(token), Accept: "application/vnd.github.raw" } });
    if (!res.ok) return "";
    return (await res.text()).slice(0, 20000);
  } catch { return ""; }
}

export async function fetchReleases(fullName: string, token?: string | null): Promise<{ tag: string; name: string; publishedAt: string | null }[]> {
  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}/releases?per_page=3`, { headers: ghHeaders(token) });
    if (!res.ok) return [];
    const rows = (await res.json()) as any[];
    return rows.map((r) => ({ tag: r.tag_name, name: r.name ?? r.tag_name, publishedAt: r.published_at ?? null }));
  } catch { return []; }
}

export async function fetchAuthenticatedUsername(token: string): Promise<string> {
  const res = await fetch("https://api.github.com/user", { headers: ghHeaders(token) });
  if (!res.ok) throw new Error("Invalid GitHub token");
  return ((await res.json()) as { login: string }).login;
}
