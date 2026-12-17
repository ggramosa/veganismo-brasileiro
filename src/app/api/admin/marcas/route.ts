import { asc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, schema } from "@/db";
import { fail, json, readJson, requireAdmin } from "@/lib/server";
import { parseBrand } from "@/lib/validate";

const { brands } = schema;

/** GET /api/admin/marcas: todas as marcas, inclusive as ocultas. */
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return json(await db.select().from(brands).orderBy(asc(brands.name)));
}

/** POST /api/admin/marcas: cadastra uma marca. */
export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await readJson(req);
  if (!body) return fail(400, "Envie os dados em JSON.");
  const parsed = parseBrand(body);
  if (!parsed.ok) return fail(422, "Confira os campos destacados.", parsed.errors);

  const [row] = await db.insert(brands).values(parsed.data).onConflictDoNothing().returning();
  if (!row) return fail(409, "Já existe uma marca com esse nome.", { name: "Nome já cadastrado." });
  revalidatePath("/");
  return json(row, 201);
}
