import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { config } from "../config.js";

/**
 * Domain types + shared store base. Mirrors the Prisma/PostgreSQL schema
 * entity-for-entity so the service layer is storage-agnostic.
 *
 * Adapters:
 *  - FileStore (default): zero-config local JSON file — perfect for local dev.
 *  - PgStore (pgStore.ts): Postgres-backed, activates when DATABASE_URL is
 *    set. This is what makes accounts/portfolios survive on Vercel, where
 *    the local filesystem is ephemeral. See docs/DATABASE.md.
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

export interface DB {
  users: User[]; githubConnections: GitHubConnection[]; repositories: Repository[];
  projects: Project[]; evidence: Evidence[]; embeddings: EmbeddingRecord[];
  portfolios: Portfolio[]; versions: Version[]; builds: Build[]; aiRuns: AiRun[];
  usageEvents: UsageEvent[]; auditLogs: AuditLog[];
}

export const emptyDb = (): DB => ({ users: [], githubConnections: [], repositories: [], projects: [], evidence: [], embeddings: [], portfolios: [], versions: [], builds: [], aiRuns: [], usageEvents: [], auditLogs: [] });

/** Shared base: holds state in memory; adapters decide how save() persists. */
export class FileStore {
  db: DB;
  protected file: string;
  constructor(skipFileIo = false) {
    this.file = join(config.dataDir, "portforge.json");
    if (skipFileIo) {
      this.db = emptyDb();
      return;
    }
    mkdirSync(config.dataDir, { recursive: true });
    this.db = existsSync(this.file) ? { ...emptyDb(), ...JSON.parse(readFileSync(this.file, "utf8")) } : emptyDb();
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
  /** Postgres-backed stores override ready(); file store is ready immediately. */
  ready(): Promise<void> {
    return Promise.resolve();
  }
}

export const newId = () => randomUUID();
export const now = () => new Date().toISOString();
