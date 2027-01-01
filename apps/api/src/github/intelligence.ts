import type { EvidenceKind } from "../db/store.js";

export interface EvidenceDraft { kind: EvidenceKind; claim: string; source: string; confidence: number; metadata: Record<string, unknown> }
export interface RepoAnalysis {
  summary: string; technologies: string[]; frameworks: string[];
  evidence: EvidenceDraft[]; missing: string[]; contradictions: string[];
}

const FRAMEWORKS: Record<string, string> = {
  react: "React", next: "Next.js", vue: "Vue", angular: "Angular", svelte: "Svelte",
  django: "Django", flask: "Flask", fastapi: "FastAPI", laravel: "Laravel",
  express: "Express", nestjs: "NestJS", rails: "Ruby on Rails", spring: "Spring",
  flutter: "Flutter", tailwind: "Tailwind CSS", typescript: "TypeScript",
  prisma: "Prisma", postgres: "PostgreSQL", mongodb: "MongoDB", redis: "Redis", docker: "Docker",
};

function detectFromText(text: string): string[] {
  const lower = text.toLowerCase();
  return Object.entries(FRAMEWORKS).filter(([k]) => lower.includes(k)).map(([, v]) => v);
}

/**
 * Deterministic analysis — every VERIFIED_FACT is traceable to a concrete source
 * (GitHub metadata, README excerpt, release tag). Nothing is invented: when the
 * README is absent or thin, that is reported in `missing`, not filled with fiction.
 */
export function analyzeRepository(input: {
  name: string; description: string | null; readme: string;
  languages: Record<string, number>; stars: number; forks: number;
  releases: { tag: string; name: string; publishedAt: string | null }[];
  homepage: string | null; pushedAt: string | null;
}): RepoAnalysis {
  const evidence: EvidenceDraft[] = [];
  const langs = Object.keys(input.languages);
  const readmeHead = input.readme.trim().split("\n").filter((l) => l.trim() && !l.startsWith("!")).slice(0, 40).join("\n");
  const frameworks = detectFromText(`${input.description ?? ""} ${readmeHead} ${langs.join(" ")}`);
  const technologies = [...new Set([...langs, ...frameworks])];
  const missing: string[] = [];
  const contradictions: string[] = [];

  evidence.push({ kind: "VERIFIED_FACT", claim: `Repository ${input.name} exists on GitHub`, source: `github.com API metadata for ${input.name}`, confidence: 1, metadata: { stars: input.stars, forks: input.forks } });
  if (input.description) evidence.push({ kind: "VERIFIED_FACT", claim: `Description: ${input.description}`, source: "GitHub repository description", confidence: 1, metadata: {} });
  else missing.push("No repository description on GitHub");

  if (langs.length) evidence.push({ kind: "VERIFIED_FACT", claim: `Primary languages: ${langs.join(", ")}`, source: "GitHub languages API", confidence: 1, metadata: input.languages });
  else missing.push("GitHub returned no language data");

  if (input.readme.trim()) {
    const firstPara = input.readme.replace(/[#>*`!]/g, "").split(/\n{2,}/).map((s) => s.trim()).find((s) => s.length > 40);
    if (firstPara) evidence.push({ kind: "VERIFIED_FACT", claim: `README states: ${firstPara.slice(0, 280)}`, source: "Repository README", confidence: 0.95, metadata: {} });
  } else missing.push("No README found — project purpose cannot be verified from documentation");

  for (const rel of input.releases.slice(0, 2)) {
    evidence.push({ kind: "VERIFIED_FACT", claim: `Release ${rel.tag} (${rel.name}) published${rel.publishedAt ? ` on ${rel.publishedAt.slice(0, 10)}` : ""}`, source: "GitHub releases API", confidence: 1, metadata: { tag: rel.tag } });
  }
  if (input.homepage) evidence.push({ kind: "VERIFIED_FACT", claim: `Homepage: ${input.homepage}`, source: "GitHub repository homepage field", confidence: 1, metadata: {} });
  if (input.stars > 0) evidence.push({ kind: "VERIFIED_FACT", claim: `${input.stars} GitHub stars`, source: "GitHub repository metadata", confidence: 1, metadata: {} });
  if (frameworks.length) evidence.push({ kind: "AI_INTERPRETATION", claim: `Likely stack includes ${frameworks.join(", ")} (detected from README/metadata keywords)`, source: "Deterministic keyword detection over README + metadata", confidence: 0.7, metadata: { frameworks } });

  if (input.description && input.readme && !input.readme.toLowerCase().includes(input.description.toLowerCase().slice(0, 30))) {
    contradictions.push("GitHub description and README framing differ — review the generated summary before publishing");
  }
  if (!input.homepage && input.releases.length === 0) missing.push("No live demo/homepage or releases found");

  const summary = input.description
    ? input.description
    : input.readme.trim()
      ? input.readme.replace(/[#>*`!]/g, "").split(/\n{2,}/).map((s) => s.trim()).find((s) => s.length > 40)?.slice(0, 280) ?? `${input.name} — see the repository for details.`
      : `${input.name} — a ${langs[0] ?? "code"} project. Add a README to strengthen the evidence base.`;

  return { summary, technologies, frameworks, evidence, missing, contradictions };
}
