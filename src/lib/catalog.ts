// Tipos de produto, sinônimos de busca e ilustrações. Ficam no código porque mudam pouco;
// as marcas ficam no banco de dados.

export const PRODUCTS: Record<string, string[]> = {
 rimel:["Rímel","rimel","rímel","máscara de cílios","mascara de cilios","máscara","mascara","cílios","cilios","mascara para cilios"],
 delineador:["Delineador","delineador","eyeliner","liner"],
 lapis:["Lápis de olho","lápis","lapis","lápis de olho","kajal"],
 sombra:["Sombra","sombra","paleta","paleta de sombras","olhos"],
 sobrancelha:["Sobrancelha","sobrancelha","gel de sobrancelha","lápis de sobrancelha"],
 base:["Base","base","base líquida","base facial"],
 corretivo:["Corretivo","corretivo","olheira","olheiras"],
 po:["Pó facial","pó","po","pó compacto","po compacto","pó solto","pó facial"],
 blush:["Blush","blush","rouge","bochecha"],
 iluminador:["Iluminador","iluminador","highlighter","glow"],
 bronzer:["Bronzer e contorno","bronzer","bronzeador","contorno","contour"],
 primer:["Primer","primer","pré-maquiagem"],
 fixador:["Fixador / bruma","fixador","bruma","spray fixador","setting spray"],
 batom:["Batom","batom","batom líquido","batom matte","lip","boca","lábios","labios"],
 gloss:["Gloss","gloss","lip oil","lip gloss","brilho labial"],
 pinceis:["Pincéis e esponjas","pincel","pincéis","pinceis","esponja","esponjas"],
 esmalte:["Esmalte","esmalte","unha","unhas"],
 demaquilante:["Demaquilante","demaquilante","água micelar","agua micelar","removedor de maquiagem"],
 limpeza:["Limpeza facial","limpeza","sabonete facial","gel de limpeza","limpador"],
 hidratante:["Hidratante","hidratante","creme","hidratante facial","hidratante corporal"],
 serum:["Sérum","sérum","serum","vitamina c","ácido","acido","niacinamida","retinol"],
 protetor:["Protetor solar","protetor","protetor solar","fps","filtro solar"],
 shampoo:["Shampoo","shampoo","xampu","cabelo"],
 condicionador:["Condicionador","condicionador"],
 capilar:["Máscara capilar","máscara capilar","mascara capilar","hidratação capilar","tratamento capilar"],
 finalizador:["Finalizador","finalizador","leave-in","creme de pentear","óleo capilar"],
 coloracao:["Coloração e tonalizante","coloração","coloracao","tintura","henna","tinta de cabelo","tinta","tonalizante","máscara pigmentante","mascara pigmentante","semipermanente","cabelo colorido","descolorante","matizador"],
 desodorante:["Desodorante","desodorante"],
 sabonete:["Sabonete","sabonete","sabonete em barra","sabonete corporal"]
};

export const ORDER: string[] = ["rimel","delineador","lapis","sombra","sobrancelha","base","corretivo","po","blush","iluminador","bronzer","primer","fixador","batom","gloss","pinceis","esmalte","demaquilante","limpeza","hidratante","serum","protetor","shampoo","condicionador","capilar","finalizador","coloracao","desodorante","sabonete"];

export const PRODUCT_KEYS = ORDER;
export const label = (k: string) => PRODUCTS[k]?.[0] ?? k;

const SVG: Record<string, (c: string) => string> = {
 wand: (c) =>`<rect x="40" y="52" width="28" height="94" rx="7" fill="${c}"/><rect x="44" y="58" width="6" height="80" rx="3" fill="#fff" opacity=".35"/><rect x="42" y="16" width="24" height="40" rx="4" fill="var(--ink)"/><g transform="rotate(14 92 80)"><rect x="90" y="26" width="5" height="80" fill="var(--ink)"/><path d="M84 30h17M84 36h17M83 42h19M83 48h19M84 54h17M85 60h15" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><rect x="86" y="104" width="13" height="36" rx="3" fill="var(--ink)"/></g>`,
 lip: (c) =>`<path d="M47 76V40Q60 20 73 34V76Z" fill="${c}"/><path d="M50 74V42Q54 34 58 31V74Z" fill="#fff" opacity=".3"/><rect x="43" y="74" width="34" height="22" fill="#e8cfa4"/><rect x="38" y="94" width="44" height="54" rx="3" fill="var(--ink)"/>`,
 pencil: (c) =>`<g transform="rotate(-18 60 80)"><rect x="52" y="34" width="16" height="112" fill="${c}"/><rect x="52" y="34" width="5" height="112" fill="#fff" opacity=".3"/><path d="M52 34L60 8L68 34Z" fill="#e8cba2"/><path d="M57 18L60 8L63 18Z" fill="${c}"/><rect x="52" y="134" width="16" height="12" fill="var(--ink)"/></g>`,
 compact: (c) =>`<circle cx="60" cy="84" r="46" fill="var(--ink)"/><circle cx="60" cy="84" r="36" fill="${c}"/><path d="M36 72Q44 56 62 52" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/><circle cx="60" cy="84" r="36" fill="none" stroke="#e8cfa4" stroke-width="3"/>`,
 pump: (c) =>`<rect x="36" y="64" width="48" height="84" rx="9" fill="${c}"/><rect x="41" y="70" width="8" height="70" rx="4" fill="#fff" opacity=".35"/><rect x="52" y="46" width="16" height="20" fill="var(--ink)"/><rect x="44" y="30" width="32" height="16" rx="3" fill="var(--ink)"/><rect x="74" y="34" width="16" height="6" fill="var(--ink)"/>`,
 gloss: (c) =>`<rect x="46" y="56" width="28" height="92" rx="12" fill="${c}"/><rect x="50" y="62" width="6" height="78" rx="3" fill="#fff" opacity=".35"/><rect x="48" y="12" width="24" height="48" rx="4" fill="var(--ink)"/>`,
 brush: (c) =>`<g transform="rotate(-20 60 80)"><path d="M48 40Q60 2 72 40Z" fill="${c}"/><rect x="50" y="38" width="20" height="22" fill="#e8cfa4"/><path d="M52 60H68L64 150H56Z" fill="var(--ink)"/></g>`,
 polish: (c) =>`<rect x="32" y="82" width="56" height="66" rx="14" fill="${c}"/><rect x="38" y="90" width="8" height="50" rx="4" fill="#fff" opacity=".35"/><rect x="48" y="18" width="24" height="66" rx="3" fill="var(--ink)"/>`,
 tube: (c) =>`<path d="M38 18H82L88 116H32Z" fill="${c}"/><path d="M42 28H50L46 110H38Z" fill="#fff" opacity=".3"/><path d="M38 18H82M38 24H82" stroke="var(--ink)" stroke-width="3"/><rect x="42" y="116" width="36" height="32" rx="3" fill="var(--ink)"/>`,
 bottle: (c) =>`<rect x="34" y="52" width="52" height="96" rx="16" fill="${c}"/><rect x="40" y="62" width="8" height="74" rx="4" fill="#fff" opacity=".35"/><rect x="44" y="30" width="32" height="24" rx="4" fill="var(--ink)"/><rect x="40" y="86" width="40" height="30" fill="#fff" opacity=".55"/>`,
 jar: (c) =>`<rect x="24" y="82" width="72" height="66" rx="8" fill="${c}"/><rect x="30" y="90" width="8" height="50" rx="4" fill="#fff" opacity=".35"/><rect x="20" y="62" width="80" height="24" rx="5" fill="var(--ink)"/>`,
 stick: (c) =>`<rect x="40" y="56" width="40" height="92" rx="12" fill="${c}"/><rect x="45" y="62" width="7" height="78" rx="3" fill="#fff" opacity=".35"/><path d="M40 60V34Q60 14 80 34V60Z" fill="var(--ink)"/>`,
 bar: (c) =>`<rect x="18" y="74" width="84" height="50" rx="20" fill="${c}"/><ellipse cx="60" cy="88" rx="34" ry="10" fill="#fff" opacity=".35"/><path d="M58 96q8-14 22-12q-6 14-22 12z" fill="var(--ink)" opacity=".7"/>`
};

const ICON: Record<string, string> = {rimel:"wand",delineador:"gloss",lapis:"pencil",sombra:"compact",sobrancelha:"pencil",base:"pump",corretivo:"gloss",po:"compact",blush:"compact",iluminador:"compact",bronzer:"compact",primer:"pump",fixador:"pump",batom:"lip",gloss:"gloss",pinceis:"brush",esmalte:"polish",demaquilante:"bottle",limpeza:"tube",hidratante:"jar",serum:"pump",protetor:"tube",shampoo:"bottle",condicionador:"bottle",capilar:"jar",finalizador:"tube",coloracao:"jar",desodorante:"stick",sabonete:"bar"};
export const art = (k: string, c: string) => (SVG[ICON[k] ?? "jar"])(c);

export const PALETTE = ["#f2a5bb","#a9d6c0","#c3b3ea","#f6c3a0","#a7cbe8","#f1d488","#e6b0d0","#b0e0d2","#f4b3a0","#d0c3f2","#f7c6d6","#bfe2b0","#efbfa6","#b6c6f0","#f3d99c","#dcb6e2","#a6dccc","#f6c2c2","#c9e6a8","#f0b0d8","#a8d8f0"];

/** Remove acentos e caixa: "Rímel" e "rimel" viram a mesma coisa. */
export const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export type Brand = {
  id: number;
  name: string;
  url: string;
  description: string;
  aliases: string;
  products: string[];
  veganSource: string | null;
};

/** Tipos de produto que combinam com o texto buscado. */
export function matchProducts(q: string): string[] {
  const n = norm(q);
  if (!n) return [];
  const keys = Object.keys(PRODUCTS);
  const exact = keys.filter((k) => PRODUCTS[k].slice(1).some((t) => norm(t) === n));
  if (exact.length) return exact;
  return keys.filter((k) =>
    PRODUCTS[k].slice(1).some((t) => {
      const x = norm(t);
      return x.startsWith(n) || (n.length > 3 && n.includes(x));
    }),
  );
}

/** Marcas cujo nome ou apelido combina com o texto buscado. */
export function matchBrands<T extends Pick<Brand, "name" | "aliases">>(q: string, list: T[]): T[] {
  const n = norm(q);
  if (n.length < 2) return [];
  return list.filter(
    (b) =>
      norm(b.name).includes(n) ||
      norm(b.aliases || "").split(/\s+/).some((a) => a && a.startsWith(n)),
  );
}

/** Busca completa: primeiro por produto, depois por marca. */
export function search<T extends Brand>(q: string, list: T[]) {
  const products = matchProducts(q);
  const byName = matchBrands(q, list);
  if (products.length) {
    const hits = list.filter((b) => b.products.some((k) => products.includes(k)));
    return { products, brands: [...hits, ...byName.filter((b) => !hits.includes(b))] };
  }
  return { products, brands: byName };
}
