import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isAdminEmail, SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase/config";

/**
 * Renova a sessão do Supabase e protege o painel e a API de admin.
 * Só entra quem está logado e tem o e-mail em ADMIN_EMAILS. A tela de login e o link do e-mail ficam abertos.
 */
export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll(list, headers) {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
        Object.entries(headers ?? {}).forEach(([k, v]) => res.headers.set(k, v));
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const { pathname } = req.nextUrl;
  const open = ["/admin/entrar", "/admin/callback", "/api/admin/link"];
  if (open.includes(pathname) || isAdminEmail(data?.claims?.email)) return res;

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Faça login para continuar." }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/admin/entrar", req.url));
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
