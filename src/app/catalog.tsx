"use client";

import { useMemo, useState } from "react";
import { art, label, ORDER, PALETTE, search, type Brand } from "@/lib/catalog";

type Colored = Brand & { color: string };

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const scrollToResults = () =>
  document.getElementById("resultados")?.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });

function Row({ b, hits }: { b: Colored; hits: string[] }) {
  const k = hits.find((h) => b.products.includes(h)) ?? b.products[0];
  return (
    <article className="row">
      <a className="pic" style={{ "--c": b.color } as React.CSSProperties} href={b.url} target="_blank"
        rel="noopener" aria-label={`${label(k)} ${b.name}: abrir site`}>
        <svg viewBox="0 0 120 160" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art(k, b.color) }} />
      </a>
      <h3 className="d">{b.name}</h3>
      <div>
        <p>{b.description}</p>
        <p className="also">
          Faz{" "}
          {b.products.map((p, i) => (
            <span key={p}>
              {i > 0 && ", "}
              {hits.includes(p) ? <b>{label(p).toLowerCase()}</b> : label(p).toLowerCase()}
            </span>
          ))}
          .
        </p>
        {b.veganSource && (
          <p className="also">
            <a href={b.veganSource} target="_blank" rel="noopener">Fonte: a marca se declara vegana</a>
          </p>
        )}
      </div>
      <a className="go" href={b.url} target="_blank" rel="noopener">Visitar o site ↗</a>
    </article>
  );
}

export default function Catalog({ brands }: { brands: Brand[] }) {
  const list = useMemo<Colored[]>(() => brands.map((b, i) => ({ ...b, color: PALETTE[i % PALETTE.length] })), [brands]);
  const [q, setQ] = useState("Rímel");
  const { products: hits, brands: found } = useMemo(() => search(q, list), [q, list]);
  const count = (k: string) => list.filter((b) => b.products.includes(k)).length;

  let title = "Escolha um produto";
  let sub = "Use o índice ou escreva acima.";
  if (q.trim()) {
    if (hits.length) {
      const n = found.filter((b) => b.products.some((k) => hits.includes(k))).length;
      title = hits.map(label).join(", ");
      sub = `${n} ${n === 1 ? "marca brasileira" : "marcas brasileiras"}`;
    } else if (found.length) {
      title = found.length === 1 ? found[0].name : "Marcas";
      sub = found.length === 1 ? `${found[0].products.length} tipos de produto` : `${found.length} marcas`;
    } else {
      title = "Nada por aqui";
      sub = "";
    }
  }

  return (
    <>
      <section className="hero">
        <form role="search" className="ask d" onSubmit={(e) => {
          e.preventDefault();
          (document.activeElement as HTMLElement | null)?.blur();
          scrollToResults();
        }}>
          <label htmlFor="q">Procuro</label>
          <input id="q" type="search" placeholder="rímel" autoComplete="off" enterKeyHint="search"
            value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
        <div className="lede">
          <p>
            Escreva um produto ou o nome de uma marca. A lista abaixo mostra quem faz aquilo no Brasil sem
            ingredientes de origem animal e sem testes em animais, com o link para o site de cada marca.
          </p>
          <div className="idx">
            <h2>Índice de produtos</h2>
            <div>
              {ORDER.filter(count).map((k, i) => (
                <span key={k}>
                  {i > 0 && <span className="sep">/</span>}
                  <button type="button" aria-pressed={hits.length === 1 && hits[0] === k}
                    onClick={() => { setQ(label(k)); scrollToResults(); }}>
                    {label(k)}<sup>{count(k)}</sup>
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main>
        <section className="res" id="resultados" aria-live="polite">
          <div className="rh"><h2 className="d">{title}</h2><p>{sub}</p></div>
          {found.map((b) => <Row key={b.id} b={b} hits={hits} />)}
          {q.trim() && !hits.length && !found.length && (
            <p className="empty">
              Ainda não há marcas para “{q}”. Tente outro nome no índice de produtos acima,
              ou <a href="/sugerir">sugira uma marca</a>.
            </p>
          )}
        </section>
        <section className="all" id="todas">
          <h2 className="d">Todas as marcas</h2>
          <ul>
            {[...list].sort((a, b) => a.name.localeCompare(b.name, "pt")).map((b) => (
              <li key={b.id}>
                <a href={b.url} target="_blank" rel="noopener"><b>{b.name}</b><i /><small>{host(b.url)}</small></a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
