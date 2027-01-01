import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";

let server: Server;
let base = "";
let token = "";

beforeAll(async () => {
  const { default: app } = await import("../src/app.js");
  await new Promise<void>((resolve) => { server = app.listen(0, resolve); });
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

afterAll(() => server?.close());

const email = `test-${Date.now()}@example.dev`;

describe("API integration", () => {
  it("health reports provider state honestly", async () => {
    const r = await fetch(`${base}/api/health`);
    const j = await r.json();
    expect(j.ok).toBe(true);
    expect(j.ai.provider).toBeDefined();
  });

  it("registers, logs in, and rejects bad credentials", async () => {
    const reg = await fetch(`${base}/api/auth/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: "Test Dev", email, password: "password-123" }) });
    expect(reg.status).toBe(201);
    token = (await reg.json()).token;
    const bad = await fetch(`${base}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password: "wrong-password" }) });
    expect(bad.status).toBe(401);
    const me = await fetch(`${base}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
    expect(me.status).toBe(200);
  });

  it("protects routes without a token", async () => {
    const r = await fetch(`${base}/api/repositories`);
    expect(r.status).toBe(401);
  });

  it("generates and builds a portfolio with no projects (honest empty state)", async () => {
    const r = await fetch(`${base}/api/portfolios`, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ name: "Test Portfolio", instruction: "Create a professional portfolio" }) });
    expect(r.status).toBe(201);
    const j = await r.json();
    expect(j.build.status).toBe("succeeded");
    expect(j.files).toContain("index.html");
    const preview = await fetch(`${base}/preview/${j.portfolio.userId}/${j.portfolio.id}/index.html`);
    expect(preview.status).toBe(200);
    expect(await preview.text()).toContain("Test Dev");
  });
});
