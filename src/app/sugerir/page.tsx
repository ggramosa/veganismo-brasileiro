import type { Metadata } from "next";
import Footer from "../footer";
import Header from "../header";
import SuggestForm from "./form";

export const metadata: Metadata = { title: "Sugerir marca" };

export default function Sugerir() {
  return (
    <>
      <Header current="sugerir" />
      <main className="page">
        <h1 className="d">Sugerir marca</h1>
        <p className="lead">
          Conhece uma marca brasileira em que <strong>todos</strong> os produtos são veganos? Conte pra gente.
          Cada sugestão é conferida no site oficial da marca antes de entrar no guia.
        </p>
        <SuggestForm />
      </main>
      <Footer />
    </>
  );
}
