import { describe, expect, it } from "vitest";
import { PRODUCTS, label, matchBrands, matchProducts, norm, search, type Brand } from "../src/lib/catalog";

const brand = (id: number, name: string, products: string[], aliases = ""): Brand => ({
  id, name, url: `https://${id}.com.br`, description: "", aliases, products, veganSource: null,
} as Brand);

const LIST = [
  brand(1, "Vizzela", ["rimel", "batom", "base"], "vizela"),
  brand(2, "Lola Cosmetics", ["shampoo", "condicionador"], "lola"),
  brand(3, "Amokarité", ["rimel", "gloss"], "amo karite"),
];

describe("norm", () => {
  it("ignora acentos, caixa e espaços nas pontas", () => {
    expect(norm("  Rímel ")).toBe("rimel");
    expect(norm("PÓ FACIAL")).toBe("po facial");
  });
});

describe("matchProducts", () => {
  it("acha o produto com ou sem acento", () => {
    expect(matchProducts("rímel")).toEqual(["rimel"]);
    expect(matchProducts("rimel")).toEqual(["rimel"]);
  });

  it("entende sinônimos", () => {
    expect(matchProducts("máscara de cílios")).toContain("rimel");
    expect(matchProducts("xampu")).toEqual(["shampoo"]);
    expect(matchProducts("fps")).toEqual(["protetor"]);
  });

  it("aceita o começo da palavra", () => {
    expect(matchProducts("condic")).toEqual(["condicionador"]);
  });

  it("não devolve nada para busca vazia ou desconhecida", () => {
    expect(matchProducts("   ")).toEqual([]);
    expect(matchProducts("xyzabc")).toEqual([]);
  });
});

describe("matchBrands", () => {
  it("acha a marca pelo nome, sem acento", () => {
    expect(matchBrands("amokarite", LIST).map((b) => b.id)).toEqual([3]);
  });

  it("acha a marca pelo apelido", () => {
    expect(matchBrands("vizela", LIST).map((b) => b.id)).toEqual([1]);
  });

  it("ignora buscas de uma letra", () => {
    expect(matchBrands("v", LIST)).toEqual([]);
  });
});

describe("search", () => {
  it("lista as marcas que fazem o produto buscado", () => {
    const r = search("rimel", LIST);
    expect(r.products).toEqual(["rimel"]);
    expect(r.brands.map((b) => b.id)).toEqual([1, 3]);
  });

  it("cai para a busca por marca quando não é um produto", () => {
    const r = search("lola", LIST);
    expect(r.products).toEqual([]);
    expect(r.brands.map((b) => b.name)).toEqual(["Lola Cosmetics"]);
  });
});

describe("PRODUCTS", () => {
  it("cada tipo tem um nome de exibição e ao menos um termo de busca", () => {
    for (const [key, terms] of Object.entries(PRODUCTS)) {
      expect(terms.length, key).toBeGreaterThanOrEqual(2);
      expect(label(key)).toBe(terms[0]);
    }
  });
});
