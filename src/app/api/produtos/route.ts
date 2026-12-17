import { productIndex, publishedBrands } from "@/lib/data";
import { json } from "@/lib/server";

export const revalidate = 300;

/** GET /api/produtos: tipos de produto, sinônimos aceitos na busca e quantas marcas fazem cada um. */
export async function GET() {
  return json(productIndex(await publishedBrands()));
}
