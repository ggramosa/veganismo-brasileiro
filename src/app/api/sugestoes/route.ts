import { and, eq, gt, sql } from "drizzle-orm";
import { headers } from "next/headers";
import { db, schema } from "@/db";
import { fail, json, readJson } from "@/lib/server";
import { parseSuggestion } from "@/lib/validate";

const PER_HOUR = 5;

async function ipHash() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "desconhecido";
  const data = new TextEncoder().encode(ip + (process.env.IP_HASH_SALT ?? ""));
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Buffer.from(digest).toString("hex").slice(0, 32);
}

/** POST /api/sugestoes: o público sugere uma marca; ela entra como "pendente" para moderação. */
export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return fail(400, "Envie os dados em JSON.");

  // Campo invisível para pessoas: se vier preenchido, é robô. Respondemos "ok" sem gravar.
  if (typeof body.website === "string" && body.website !== "") return json({ ok: true }, 201);

  const parsed = parseSuggestion(body);
  if (!parsed.ok) return fail(422, "Confira os campos destacados.", parsed.errors);

  const hash = await ipHash();
  const { suggestions } = schema;
  const [{ n }] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(suggestions)
    .where(and(eq(suggestions.ipHash, hash), gt(suggestions.createdAt, sql`now() - interval '1 hour'`)));
  if (n >= PER_HOUR) return fail(429, "Muitas sugestões seguidas. Tente de novo daqui a pouco.");

  await db.insert(suggestions).values({ ...parsed.data, ipHash: hash });
  return json({ ok: true }, 201);
}
