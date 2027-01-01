import { config } from "../config.js";
import { FileStore } from "./fileStore.js";
import { PgStore } from "./pgStore.js";

export * from "./fileStore.js";

const usingPostgres = Boolean(config.databaseUrl);
export const store: FileStore = usingPostgres ? new PgStore() : new FileStore();
export const storageKind = usingPostgres ? "postgresql" : "local-file-store";
