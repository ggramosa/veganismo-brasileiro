import { search } from "@/lib/catalog";
import { publishedBrands, toPublic } from "@/lib/data";
import { json } from "@/lib/server";

export const revalidate = 300;

/**
 * GET /api/marcas            todas as marcas publicadas
 * GET /api/marcas?q=rimel    busca por produto ou marca, sem diferenciar acentos
 * GET /api/marcas?produto=batom   filtra por chave de tipo de produto
 */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const q = params.get("q")?.slice(0, 80) ?? "";
  const produto = params.get("produto");
  let list = await publishedBrands();
  let produtos: string[] = [];
  if (q) ({ brands: list, products: produtos } = search(q, list));
  if (produto) list = list.filter((b) => b.products.includes(produto));
  return json({ total: list.length, ...(q ? { busca: q, produtos } : {}), marcas: list.map(toPublic) });
}
