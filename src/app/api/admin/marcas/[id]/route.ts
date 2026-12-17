import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { fail, json, parseId, readJson, requireAdmin } from "@/lib/server";
import { parseBrand } from "@/lib/validate";

const { brands } = schema;
type Ctx = { params: Promise<{ id: string }> };

/** PATCH /api/admin/marcas/:id: edita uma marca (envie todos os campos). */
export async function PATCH(req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  if (!id) return fail(404, "Marca não encontrada.");
  const body = await readJson(req);
  if (!body) return fail(400, "Envie os dados em JSON.");
  const parsed = parseBrand(body);
  if (!parsed.ok) return fail(422, "Confira os campos destacados.", parsed.errors);

  const [dup] = await db.select({ id: brands.id }).from(brands)
    .where(and(eq(brands.name, parsed.data.name), ne(brands.id, id)));
  if (dup) return fail(409, "Já existe uma marca com esse nome.", { name: "Nome já cadastrado." });

  const [row] = await db.update(brands).set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(brands.id, id)).returning();
  if (!row) return fail(404, "Marca não encontrada.");
  revalidatePath("/");
  return json(row);
}

/** DELETE /api/admin/marcas/:id: remove uma marca. */
export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  if (!id) return fail(404, "Marca não encontrada.");
  const [row] = await db.delete(brands).where(eq(brands.id, id)).returning({ id: brands.id });
  if (!row) return fail(404, "Marca não encontrada.");
  revalidatePath("/");
  return json({ ok: true });
}
