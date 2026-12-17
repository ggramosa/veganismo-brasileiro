import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

/** O link do e-mail volta para cá com um código, que vira a sessão do painel. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (code) {
    const { error } = await (await supabaseServer()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL("/admin", url.origin));
  }
  return NextResponse.redirect(new URL("/admin/entrar?erro=link", url.origin));
}
