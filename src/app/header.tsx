import Link from "next/link";

type Props = { current?: "guia" | "sugerir" | "admin"; children?: React.ReactNode };

export default function Header({ current = "guia", children }: Props) {
  return (
    <header className="top">
      <div>
        <Link href="/" className="d" style={{ textDecoration: "none", display: "block" }}>
          Vegana<i>.</i>br
        </Link>
        <span>Guia de marcas brasileiras 100% veganas</span>
      </div>
      <nav>
        {children ?? (
          <>
            {current === "guia" ? (
              <>
                <a href="#resultados">Resultados</a>
                <a href="#todas">Todas as marcas</a>
              </>
            ) : (
              <Link href="/">Voltar ao guia</Link>
            )}
            <Link href="/sugerir" className="pill" aria-current={current === "sugerir" ? "page" : undefined}>
              Enviar sugestão
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
