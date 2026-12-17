import "server-only";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { label, ORDER, PRODUCTS, type Brand } from "./catalog";

const { brands } = schema;

/** Marcas publicadas, na ordem em que foram cadastradas (define a cor de cada uma). */
export async function publishedBrands(): Promise<Brand[]> {
  return db
    .select({
      id: brands.id, name: brands.name, url: brands.url, description: brands.description,
      aliases: brands.aliases, products: brands.products, veganSource: brands.veganSource,
    })
    .from(brands)
    .where(eq(brands.published, true))
    .orderBy(asc(brands.id));
}

/** Formato da API pública, com os nomes em português. */
export const toPublic = (b: Brand) => ({
  id: b.id,
  nome: b.name,
  site: b.url,
  descricao: b.description,
  produtos: b.products.map((k) => ({ chave: k, nome: label(k) })),
  fonteVegana: b.veganSource,
});

export const productIndex = (list: Brand[]) =>
  ORDER.map((k) => ({
    chave: k,
    nome: label(k),
    sinonimos: PRODUCTS[k].slice(1),
    marcas: list.filter((b) => b.products.includes(k)).length,
  }));
