// Vercel serverless entrypoint.
// Express app is imported from src/app.ts and exported as the request handler.
// Local dev is unaffected: `npm run dev` still runs src/server.ts with app.listen().
import type { VercelRequest, VercelResponse } from "@vercel/node";
import app from "../src/app.js";

export default function handler(req: VercelRequest, res: VercelResponse) {
  return (app as any)(req, res);
}

// Allow longer AI generation / GitHub analysis calls on Vercel functions.
export const config = { maxDuration: 60 };
