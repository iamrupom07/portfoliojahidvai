import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  category: text("category").notNull(), // "Design" | "Marketing" | "Social Media"
  description: text("description").notNull(),
  image: text("image").notNull(), // Base64 data URL
  accent: text("accent").notNull().default("teal"), // "teal" | "orange" | "ink" | "sky"
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
