import pg from "pg";
import { randomUUID } from "node:crypto";
import { config } from "../config.js";
import { FileStore, emptyDb, type DB } from "./fileStore.js";

/**
 * Postgres-backed store.
 *
 * Activates automatically when DATABASE_URL is set (Neon, Supabase, or any
 * Postgres). The whole domain state lives in one `portforge_state` row whose
 * JSON payload mirrors the file-store shape exactly, so every service above
 * `store.db` works unchanged. Writes are debounced (50ms) and serialized;
 * the normalized Prisma schema in prisma/schema.prisma remains the path for
 * splitting state into per-entity tables later.
 *
 * Portfolio generated files are persisted in `portforge_files` so previews
 * and publishing survive serverless cold starts too.
 */
const CREATE_STATE = `
  CREATE TABLE IF NOT EXISTS portforge_state (
    id         TEXT PRIMARY KEY,
    data       JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
const CREATE_FILES = `
  CREATE TABLE IF NOT EXISTS portforge_files (
    user_id      TEXT NOT NULL,
    portfolio_id TEXT NOT NULL,
    path         TEXT NOT NULL,
    content      TEXT NOT NULL,
    updated_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, portfolio_id, path)
  )`;

export class PgStore extends FileStore {
  private pool: pg.Pool;
  private writeTimer: NodeJS.Timeout | null = null;
  private writeChain: Promise<void> = Promise.resolve();
  private readyPromise: Promise<void>;

  constructor() {
    super(true); // skip local file I/O — Postgres is the source of truth
    const needsSsl = /sslmode=require|neon\.tech|supabase\.co/.test(config.databaseUrl);
    this.pool = new pg.Pool({
      connectionString: config.databaseUrl,
      ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
      max: 5,
    });
    this.pool.on("error", (err) => console.error("[portforge-db] pool error:", err.message));
    this.readyPromise = this.init();
  }

  private async init(): Promise<void> {
    await this.pool.query(CREATE_STATE);
    await this.pool.query(CREATE_FILES);
    const { rows } = await this.pool.query<{ data: DB }>(
      "SELECT data FROM portforge_state WHERE id = $1",
      ["main"],
    );
    if (rows[0]?.data) {
      this.db = { ...emptyDb(), ...rows[0].data };
      console.log("[portforge-db] Loaded persisted state from PostgreSQL");
    } else {
      await this.flushNow();
      console.log("[portforge-db] Initialized fresh state in PostgreSQL");
    }
  }

  /** Resolves once initial load/migration finished. Awaited by middleware. */
  ready(): Promise<void> {
    return this.readyPromise;
  }

  override save(): void {
    if (this.writeTimer) clearTimeout(this.writeTimer);
    this.writeTimer = setTimeout(() => {
      this.writeChain = this.writeChain.then(() => this.flushNow()).catch((err) => {
        console.error("[portforge-db] flush failed:", err instanceof Error ? err.message : err);
      });
    }, 50);
  }

  private async flushNow(): Promise<void> {
    await this.pool.query(
      `INSERT INTO portforge_state (id, data, updated_at) VALUES ($1, $2, now())
       ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
      ["main", JSON.stringify(this.db)],
    );
  }

  // ---- Portfolio file persistence (survives cold starts) ----

  async putFile(userId: string, portfolioId: string, path: string, content: string): Promise<void> {
    await this.pool.query(
      `INSERT INTO portforge_files (user_id, portfolio_id, path, content, updated_at)
       VALUES ($1, $2, $3, $4, now())
       ON CONFLICT (user_id, portfolio_id, path)
       DO UPDATE SET content = EXCLUDED.content, updated_at = now()`,
      [userId, portfolioId, path, content],
    );
  }

  async listFiles(userId: string, portfolioId: string): Promise<{ path: string; content: string }[]> {
    const { rows } = await this.pool.query<{ path: string; content: string }>(
      "SELECT path, content FROM portforge_files WHERE user_id = $1 AND portfolio_id = $2 ORDER BY path",
      [userId, portfolioId],
    );
    return rows;
  }

  async deletePortfolioFiles(userId: string, portfolioId: string): Promise<void> {
    await this.pool.query(
      "DELETE FROM portforge_files WHERE user_id = $1 AND portfolio_id = $2",
      [userId, portfolioId],
    );
  }
}

export { randomUUID as pgNewId };
