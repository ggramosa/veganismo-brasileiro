import { desc, eq, getTableColumns } from "drizzle-orm";
import { db, schema } from "@/db";
import { json, requireAdmin } from "@/lib/server";

const { suggestions } = schema;
const STATUS = ["pendente", "aprovada", "recusada"] as const;

/** GET /api/admin/sugestoes?status=pendente: fila de moderação. */
export async function GET(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const s = new URL(req.url).searchParams.get("status");
  const status = STATUS.find((x) => x === s);
  const { ipHash, ...cols } = getTableColumns(suggestions); // o hash do IP não sai do servidor
  void ipHash;
  const rows = await db.select(cols).from(suggestions)
    .where(status ? eq(suggestions.status, status) : undefined)
    .orderBy(desc(suggestions.createdAt)).limit(200);
  return json(rows);
}
