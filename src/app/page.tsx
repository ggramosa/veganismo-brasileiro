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
      <section className="cta">
        <p>Conhece uma marca brasileira 100% vegana que não está aqui?</p>
        <Link href="/sugerir">Sugerir uma marca →</Link>
      </section>
      <Footer note={`${brands.length} marcas · atualizado em ${month}`} />
    </>
  );
}
