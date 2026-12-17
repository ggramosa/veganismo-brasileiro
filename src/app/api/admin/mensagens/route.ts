import { desc, eq, getTableColumns } from "drizzle-orm";
import { db, schema } from "@/db";
import { json, requireAdmin } from "@/lib/server";

const { messages } = schema;
const STATUS = ["nova", "lida"] as const;

/** GET /api/admin/mensagens?status=nova: sugestões gerais recebidas. */
export async function GET(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const s = new URL(req.url).searchParams.get("status");
  const status = STATUS.find((x) => x === s);
  const { ipHash, ...cols } = getTableColumns(messages); // o hash do IP não sai do servidor
  void ipHash;
  const rows = await db.select(cols).from(messages)
    .where(status ? eq(messages.status, status) : undefined)
    .orderBy(desc(messages.createdAt)).limit(200);
  return json(rows);
}
