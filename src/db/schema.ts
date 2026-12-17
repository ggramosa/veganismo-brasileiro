import { sql } from "drizzle-orm";
import { boolean, index, integer, pgEnum, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const brands = pgTable("brands", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  url: text("url").notNull(),
  description: text("description").notNull(),
  /** Apelidos para a busca, separados por espaço ("two one 2112"). */
  aliases: text("aliases").notNull().default(""),
  /** Chaves de tipo de produto (ver src/lib/catalog.ts). */
  products: text("products").array().notNull().default(sql`'{}'::text[]`),
  /** Página do site oficial onde a marca afirma ser 100% vegana. */
  veganSource: text("vegan_source"),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const suggestionStatus = pgEnum("suggestion_status", ["pendente", "aprovada", "recusada"]);

export const suggestions = pgTable(
  "suggestions",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    url: text("url").notNull(),
    products: text("products").array().notNull().default(sql`'{}'::text[]`),
    veganSource: text("vegan_source"),
    note: text("note").notNull().default(""),
    contact: text("contact"),
    status: suggestionStatus("status").notNull().default("pendente"),
    /** Marca criada a partir desta sugestão, quando aprovada. */
    brandId: integer("brand_id").references(() => brands.id, { onDelete: "set null" }),
    /** Hash do IP de quem enviou, só para limitar envios repetidos. */
    ipHash: text("ip_hash"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  },
  (t) => [index("suggestions_status_idx").on(t.status), index("suggestions_ip_idx").on(t.ipHash, t.createdAt)],
);

export const messageStatus = pgEnum("message_status", ["nova", "lida"]);

/** Sugestões gerais sobre o site (ideias, correções, elogios), fora do fluxo de marcas. */
export const messages = pgTable(
  "messages",
  {
    id: serial("id").primaryKey(),
    message: text("message").notNull(),
    contact: text("contact"),
    status: messageStatus("status").notNull().default("nova"),
    /** Hash do IP de quem enviou, só para limitar envios repetidos. */
    ipHash: text("ip_hash"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    readAt: timestamp("read_at", { withTimezone: true }),
  },
  (t) => [index("messages_status_idx").on(t.status), index("messages_ip_idx").on(t.ipHash, t.createdAt)],
);

export type BrandRow = typeof brands.$inferSelect;
export type SuggestionRow = typeof suggestions.$inferSelect;
export type MessageRow = typeof messages.$inferSelect;
