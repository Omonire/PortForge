import { describe, expect, it } from "vitest";
import { generateLocalPortfolio } from "../src/ai/agent.js";
import { cosine, embed } from "../src/ai/provider.js";

describe("local portfolio generator", () => {
  it("generates a complete evidence-bound site", () => {
    const r = generateLocalPortfolio("Ada Lovelace",
      [{ id: "1", userId: "u", repositoryId: null, name: "Analytical Engine", summary: "Compute engine", technologies: ["Python"], links: { GitHub: "https://github.com/x/y" }, status: "draft", createdAt: "", updatedAt: "" }],
      [{ id: "1", userId: "u", projectId: "1", kind: "VERIFIED_FACT", claim: "12 GitHub stars", source: "GitHub metadata", confidence: 1, metadata: {}, createdAt: "" }],
      "Focus on backend work");
    expect(r.files.map((f) => f.path)).toEqual(["index.html", "styles.css", "script.js"]);
    expect(r.files[0].content).toContain("Analytical Engine");
    expect(r.files[0].content).toContain("12 GitHub stars");
    expect(r.usedLocalFallback).toBe(true);
  });
});

describe("embeddings", () => {
  it("ranks similar text higher", () => {
    const q = embed("python flask api backend");
    expect(cosine(q, embed("flask python api server"))).toBeGreaterThan(cosine(q, embed("cooking recipes garden")));
  });
});
