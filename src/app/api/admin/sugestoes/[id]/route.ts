import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { fail, json, parseId, readJson, requireAdmin } from "@/lib/server";
import { parseBrand } from "@/lib/validate";

const { brands, suggestions } = schema;
type Ctx = { params: Promise<{ id: string }> };

/**
 * PATCH /api/admin/sugestoes/:id
 *   { "acao": "aprovar", "marca": { ...campos da marca } }  cria a marca e marca a sugestão como aprovada
 *   { "acao": "recusar" }                                    marca como recusada
 *   { "acao": "reabrir" }                                    volta para pendente
 */
export async function PATCH(req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  if (!id) return fail(404, "Sugestão não encontrada.");
  const body = await readJson(req);
  if (!body) return fail(400, "Envie os dados em JSON.");

  const [current] = await db.select().from(suggestions).where(eq(suggestions.id, id));
  if (!current) return fail(404, "Sugestão não encontrada.");

  if (body.acao === "recusar" || body.acao === "reabrir") {
    const status = body.acao === "recusar" ? "recusada" : "pendente";
    const [row] = await db.update(suggestions)
      .set({ status, reviewedAt: status === "pendente" ? null : new Date() })
      .where(eq(suggestions.id, id)).returning();
    return json(row);
  }

  if (body.acao !== "aprovar") return fail(400, 'Use "aprovar", "recusar" ou "reabrir".');
  if (current.status === "aprovada") return fail(409, "Esta sugestão já foi aprovada.");
  const marca = body.marca && typeof body.marca === "object" ? (body.marca as Record<string, unknown>) : {};
  const parsed = parseBrand(marca);
  if (!parsed.ok) return fail(422, "Confira os campos destacados.", parsed.errors);

  const result = await db.transaction(async (tx) => {
    const [brand] = await tx.insert(brands).values(parsed.data).onConflictDoNothing().returning();
    if (!brand) return null;
    const [row] = await tx.update(suggestions)
      .set({ status: "aprovada", brandId: brand.id, reviewedAt: new Date() })
      .where(eq(suggestions.id, id)).returning();
    return { brand, suggestion: row };
  });
  if (!result) return fail(409, "Já existe uma marca com esse nome.", { name: "Nome já cadastrado." });
  revalidatePath("/");
  return json(result);
}
