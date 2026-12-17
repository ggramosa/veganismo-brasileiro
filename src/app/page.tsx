import Link from "next/link";
import { publishedBrands } from "@/lib/data";
import Catalog from "./catalog";
import Footer from "./footer";
import Header from "./header";

// A página é gerada de forma estática e refeita quando o painel altera uma marca.
export const revalidate = 3600;

export default async function Home() {
  const brands = await publishedBrands();
  const month = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "America/Sao_Paulo" })
    .format(new Date());
  return (
    <>
      <Header />
      <Catalog brands={brands} />
      <section className="cta" id="sugestoes">
        <div>
          <h2 className="d">Sua sugestão é bem-vinda</h2>
          <p>Conhece uma marca brasileira 100% vegana que não está aqui, ou tem uma ideia para o guia?</p>
        </div>
        <div className="row2">
          <Link href="/sugerir" className="btn">Sugerir uma marca</Link>
          <Link href="/sugerir?tipo=geral" className="btn ghost">Outra sugestão</Link>
        </div>
      </section>
      <Footer note={`${brands.length} marcas · atualizado em ${month}`} />
    </>
  );
}
