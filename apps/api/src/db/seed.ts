import { hashPassword } from "../security/auth.js";
import { newId, now, store } from "./store.js";

const email = process.env.SEED_EMAIL ?? "demo@portforge.dev";
if (!store.db.users.some((u) => u.email === email)) {
  store.db.users.push({ id: newId(), email, name: "Demo Developer", passwordHash: await hashPassword(process.env.SEED_PASSWORD ?? "demo-password-123"), role: "user", createdAt: now() });
  store.save();
  console.log(`Seeded demo user ${email} (override with SEED_EMAIL / SEED_PASSWORD).`);
} else {
  console.log(`Demo user ${email} already exists.`);
}
