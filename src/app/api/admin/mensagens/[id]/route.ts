import { eq, getTableColumns } from "drizzle-orm";
import { db, schema } from "@/db";
import { fail, json, parseId, readJson, requireAdmin } from "@/lib/server";

const { messages } = schema;
type Ctx = { params: Promise<{ id: string }> };

/**
 * PATCH /api/admin/mensagens/:id
 *   { "acao": "lida" }  marca como lida
 *   { "acao": "nova" }  volta para não lida
 */
export async function PATCH(req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  if (!id) return fail(404, "Mensagem não encontrada.");
  const body = await readJson(req);
  if (!body || (body.acao !== "lida" && body.acao !== "nova")) return fail(400, 'Use "lida" ou "nova".');
  const { ipHash, ...cols } = getTableColumns(messages);
  void ipHash;
  const [row] = await db.update(messages)
    .set({ status: body.acao, readAt: body.acao === "lida" ? new Date() : null })
    .where(eq(messages.id, id)).returning(cols);
  return row ? json(row) : fail(404, "Mensagem não encontrada.");
}

/** DELETE /api/admin/mensagens/:id: apaga a mensagem. */
export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const id = parseId((await params).id);
  if (!id) return fail(404, "Mensagem não encontrada.");
  const [row] = await db.delete(messages).where(eq(messages.id, id)).returning({ id: messages.id });
  return row ? json({ ok: true }) : fail(404, "Mensagem não encontrada.");
}
