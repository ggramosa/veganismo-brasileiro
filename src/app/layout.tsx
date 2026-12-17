import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Beleza vegana brasileira", template: "%s · Beleza vegana brasileira" },
  description:
    "Guia de marcas brasileiras de cosméticos 100% veganas. Busque um produto, como rímel ou batom, e veja quais marcas nacionais o fazem.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fbe0e8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap"
        />
      </head>
      <body>
        <div className="pad">
          <div className="w">{children}</div>
        </div>
      </body>
    </html>
  );
}
