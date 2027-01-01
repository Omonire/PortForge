import { describe, expect, it } from "vitest";
import { analyzeRepository } from "../src/github/intelligence.js";

describe("repository intelligence", () => {
  it("extracts verified facts with provenance from README + metadata", () => {
    const a = analyzeRepository({
      name: "demo-api", description: "A REST API for demos",
      readme: "# Demo API\n\nDemo API is a production-ready REST service built with Express and TypeScript.",
      languages: { TypeScript: 8000, JavaScript: 1000 }, stars: 42, forks: 3,
      releases: [{ tag: "v1.2.0", name: "v1.2.0", publishedAt: "2026-01-01T00:00:00Z" }],
      homepage: "https://demo.example.com", pushedAt: "2026-06-01T00:00:00Z",
    });
    expect(a.technologies).toContain("TypeScript");
    expect(a.technologies).toContain("Express");
    expect(a.evidence.some((e) => e.kind === "VERIFIED_FACT" && e.claim.includes("42 GitHub stars"))).toBe(true);
    expect(a.evidence.some((e) => e.claim.includes("v1.2.0"))).toBe(true);
    expect(a.summary).toBe("A REST API for demos");
  });

  it("reports missing documentation instead of inventing facts", () => {
    const a = analyzeRepository({
      name: "empty-repo", description: null, readme: "", languages: {},
      stars: 0, forks: 0, releases: [], homepage: null, pushedAt: null,
    });
    expect(a.missing).toContain("No README found — project purpose cannot be verified from documentation");
    expect(a.evidence.filter((e) => e.kind === "VERIFIED_FACT").every((e) => e.source.length > 0)).toBe(true);
  });
});
