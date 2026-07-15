import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

let isBootstrapped = false;

export async function getDb() {
  const { env } = await import("cloudflare:workers");

  if (!env.DB) {
    throw new Error(
      "Cloudflare D1 binding `DB` is unavailable. Set the `d1` field in .openai/hosting.json to `DB` or let your control plane inject the real binding values before using the database."
    );
  }

  if (!isBootstrapped) {
    isBootstrapped = true;
    await env.DB.prepare(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT NOT NULL,
        image TEXT NOT NULL,
        accent TEXT NOT NULL DEFAULT 'teal',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `).run().catch((err: any) => {
      console.error("Failed to bootstrap projects table:", err);
      isBootstrapped = false; // retry next time if it failed
    });
  }

  return drizzle(env.DB, { schema });
}
