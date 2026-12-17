import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "../../header";
import LoginForm from "./form";

export const metadata: Metadata = { title: "Entrar no painel", robots: { index: false } };

export default function Entrar() {
  return (
    <>
      <Header current="admin" />
      <main className="page">
        <h1 className="d">Painel</h1>
        <p className="lead">Área de curadoria. Digite seu e-mail para receber um link de acesso, sem senha.</p>
        <Suspense>
          <LoginForm />
        </Suspense>
      </main>
    </>
  );
}
