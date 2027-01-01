import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { config } from "../config.js";

/**
 * Local development store. Mirrors the Prisma/PostgreSQL schema entity-for-entity
 * so the service layer is storage-agnostic. Production: set DATABASE_URL and use
 * Prisma (see prisma/schema.prisma + docs/DATABASE.md). This adapter exists so
 * the product runs with zero infrastructure locally.
 */
export interface User { id: string; email: string; name: string; passwordHash: string; role: string; createdAt: string }
export interface GitHubConnection { id: string; userId: string; githubUsername: string; encryptedToken: string | null; scopes: string; connectedAt: string; lastSyncedAt: string | null }
export interface Repository { id: string; userId: string; owner: string; name: string; fullName: string; description: string | null; url: string; homepage: string | null; isPrivate: boolean; isSelected: boolean; languages: Record<string, number>; stars: number; forks: number; pushedAt: string | null; analyzedAt: string | null; analysis: unknown; createdAt: string; updatedAt: string }
export interface Project { id: string; userId: string; repositoryId: string | null; name: string; summary: string; technologies: string[]; links: Record<string, string>; status: string; createdAt: string; updatedAt: string }
export type EvidenceKind = "VERIFIED_FACT" | "AI_INTERPRETATION" | "USER_PROVIDED" | "UNVERIFIED_ASSUMPTION";
export interface Evidence { id: string; userId: string; projectId: string | null; kind: EvidenceKind; claim: string; source: string; confidence: number; metadata: Record<string, unknown>; createdAt: string }
export interface EmbeddingRecord { id: string; userId: string; projectId: string | null; text: string; vector: number[]; createdAt: string }
export interface Portfolio { id: string; userId: string; name: string; theme: string; status: string; currentVersion: number; createdAt: string; updatedAt: string }
export interface Version { id: string; portfolioId: string; version: number; label: string; snapshotPath: string; createdAt: string }
export interface Build { id: string; portfolioId: string; status: string; logs: string; durationMs: number; createdAt: string }
export interface AiRun { id: string; portfolioId: string | null; userId: string; provider: string; model: string; prompt: string; summary: string; promptTokens: number; completionTokens: number; estimatedCostUsd: number; status: string; createdAt: string }
export interface UsageEvent { id: string; userId: string; kind: string; quantity: number; metadata: Record<string, unknown>; createdAt: string }
export interface AuditLog { id: string; userId: string | null; action: string; metadata: Record<string, unknown>; createdAt: string }

interface DB {
  users: User[]; githubConnections: GitHubConnection[]; repositories: Repository[];
  projects: Project[]; evidence: Evidence[]; embeddings: EmbeddingRecord[];
  portfolios: Portfolio[]; versions: Version[]; builds: Build[]; aiRuns: AiRun[];
  usageEvents: UsageEvent[]; auditLogs: AuditLog[];
}

const empty = (): DB => ({ users: [], githubConnections: [], repositories: [], projects: [], evidence: [], embeddings: [], portfolios: [], versions: [], builds: [], aiRuns: [], usageEvents: [], auditLogs: [] });

class Store {
  db: DB;
  private file: string;
  constructor() {
    mkdirSync(config.dataDir, { recursive: true });
    this.file = join(config.dataDir, "portforge.json");
    this.db = existsSync(this.file) ? { ...empty(), ...JSON.parse(readFileSync(this.file, "utf8")) } : empty();
  }
  save(): void {
    const tmp = `${this.file}.tmp`;
    writeFileSync(tmp, JSON.stringify(this.db, null, 2));
    renameSync(tmp, this.file);
  }
  audit(userId: string | null, action: string, metadata: Record<string, unknown> = {}): void {
    this.db.auditLogs.push({ id: randomUUID(), userId, action, metadata, createdAt: new Date().toISOString() });
    this.save();
  }
  usage(userId: string, kind: string, quantity = 1, metadata: Record<string, unknown> = {}): void {
    this.db.usageEvents.push({ id: randomUUID(), userId, kind, quantity, metadata, createdAt: new Date().toISOString() });
    this.save();
  }
}
export const store = new Store();
export const newId = () => randomUUID();
export const now = () => new Date().toISOString();
