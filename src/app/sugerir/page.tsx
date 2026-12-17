import type { Metadata } from "next";
import Footer from "../footer";
import Header from "../header";
import Choose from "./choose";

export const metadata: Metadata = { title: "Sugestões" };

type Props = { searchParams: Promise<{ tipo?: string }> };

export default async function Sugerir({ searchParams }: Props) {
  const { tipo } = await searchParams;
  return (
    <>
      <Header current="sugerir" />
      <main className="page">
        <h1 className="d">Sugestões</h1>
        <Choose initial={tipo === "geral" ? "geral" : "marca"} />
      </main>
      <Footer />
    </>
  );
}
