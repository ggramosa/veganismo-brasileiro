import { and, eq, gt, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { fail, ipHash, isBot, json, readJson } from "@/lib/server";
import { parseMessage } from "@/lib/validate";

const PER_HOUR = 5;

/** POST /api/mensagens: sugestão geral sobre o site (ideia, correção, elogio). Chega como "nova" no painel. */
export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return fail(400, "Envie os dados em JSON.");
  if (isBot(body)) return json({ ok: true }, 201);

  const parsed = parseMessage(body);
  if (!parsed.ok) return fail(422, "Confira os campos destacados.", parsed.errors);

  const hash = await ipHash();
  const { messages } = schema;
  const [{ n }] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(messages)
    .where(and(eq(messages.ipHash, hash), gt(messages.createdAt, sql`now() - interval '1 hour'`)));
  if (n >= PER_HOUR) return fail(429, "Muitas mensagens seguidas. Tente de novo daqui a pouco.");

  await db.insert(messages).values({ ...parsed.data, ipHash: hash });
  return json({ ok: true }, 201);
}
