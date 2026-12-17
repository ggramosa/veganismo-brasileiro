import { isAdminEmail } from "@/lib/supabase/config";
import { supabaseServer } from "@/lib/supabase/server";
import { json, readJson } from "@/lib/server";

/**
 * POST /api/admin/link  { "email": "..." }
 * Envia um link de acesso (sem senha) para o e-mail, se ele estiver em ADMIN_EMAILS.
 * A resposta é sempre a mesma, para não revelar quais e-mails são de admin.
 */
export async function POST(req: Request) {
  const body = await readJson(req);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (isAdminEmail(email)) {
    const supabase = await supabaseServer();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${new URL(req.url).origin}/admin/callback`, shouldCreateUser: true },
    });
    if (error) console.error("Falha ao enviar link de acesso:", error.message);
  }
  return json({ ok: true });
}
