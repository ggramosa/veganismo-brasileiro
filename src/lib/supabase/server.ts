import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { isAdminEmail, SUPABASE_KEY, SUPABASE_URL } from "./config";

export async function supabaseServer() {
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(list) {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Chamado de um Server Component: o proxy já renova a sessão.
        }
      },
    },
  });
}

/** E-mail da pessoa logada, se ela for admin. A assinatura do token é verificada pelo Supabase. */
export async function currentAdmin() {
  const { data } = await (await supabaseServer()).auth.getClaims();
  const email = data?.claims?.email;
  return isAdminEmail(email) ? (email as string) : null;
}
