import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/supabase/server";
import Header from "../header";
import Admin from "./admin";
import SignOut from "./sign-out";

export const metadata: Metadata = { title: "Painel", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const email = await currentAdmin();
  if (!email) redirect("/admin/entrar");
  return (
    <>
      <Header current="admin">
        <a href="/" target="_blank" rel="noopener">Ver o site ↗</a>
        <SignOut />
      </Header>
      <main className="page">
        <h1 className="d">Painel</h1>
        <p className="lead">Olá, {email}. Aqui você modera as sugestões do público e cuida das marcas do guia.</p>
        <Admin />
      </main>
    </>
  );
}
