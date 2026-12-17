import { and, eq, gt, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { fail, ipHash, isBot, json, readJson } from "@/lib/server";
import { parseSuggestion } from "@/lib/validate";

const PER_HOUR = 5;

/** POST /api/sugestoes: o público sugere uma marca; ela entra como "pendente" para moderação. */
export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return fail(400, "Envie os dados em JSON.");

  // Campo invisível para pessoas: se vier preenchido, é robô. Respondemos "ok" sem gravar.
  if (isBot(body)) return json({ ok: true }, 201);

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
