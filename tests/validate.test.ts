import { describe, expect, it } from "vitest";
import { cleanUrl, parseBrand, parseMessage, parseSuggestion } from "../src/lib/validate";

describe("cleanUrl", () => {
  it("completa o https e tira a barra final", () => {
    expect(cleanUrl("marca.com.br/")).toBe("https://marca.com.br");
    expect(cleanUrl("http://marca.com.br/vegano")).toBe("http://marca.com.br/vegano");
  });

  it("recusa o que não é um site", () => {
    expect(cleanUrl("")).toBeNull();
    expect(cleanUrl("javascript:alert(1)")).toBeNull();
    expect(cleanUrl("ftp://marca.com.br")).toBeNull();
    expect(cleanUrl("semponto")).toBeNull();
  });
});

describe("parseBrand", () => {
  const ok = {
    name: "  Marca   Teste ", url: "marcateste.com.br", description: "Maquiagem vegana de teste.",
    aliases: "MT", products: ["batom", "batom", "rimel"],
  };

  it("limpa e normaliza os campos", () => {
    const r = parseBrand(ok);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.data).toMatchObject({
      name: "Marca Teste", url: "https://marcateste.com.br", aliases: "mt",
      products: ["batom", "rimel"], veganSource: null, published: true,
    });
  });

  it("aponta cada campo inválido", () => {
    const r = parseBrand({ name: "x", url: "nada", description: "curta", products: ["inexistente"], veganSource: "nada" });
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(Object.keys(r.errors).sort()).toEqual(["description", "name", "products", "url", "veganSource"]);
  });

  it("exige ao menos um tipo de produto", () => {
    const r = parseBrand({ ...ok, products: [] });
    expect(r.ok).toBe(false);
  });
});

describe("parseSuggestion", () => {
  it("aceita só nome e site", () => {
    const r = parseSuggestion({ name: "Marca", url: "marca.com.br" });
    expect(r).toEqual({
      ok: true,
      data: { name: "Marca", url: "https://marca.com.br", products: [], veganSource: null, note: "", contact: null },
    });
  });

  it("recusa comentário longo demais", () => {
    const r = parseSuggestion({ name: "Marca", url: "marca.com.br", note: "a".repeat(1001) });
    expect(r.ok).toBe(false);
  });
});

describe("parseMessage", () => {
  it("aceita uma sugestão geral com contato opcional", () => {
    expect(parseMessage({ message: "  Adicionem filtro por preço  " })).toEqual({
      ok: true, data: { message: "Adicionem filtro por preço", contact: null },
    });
  });

  it("recusa mensagem vazia ou longa demais", () => {
    expect(parseMessage({ message: "oi" }).ok).toBe(false);
    expect(parseMessage({ message: "a".repeat(2001) }).ok).toBe(false);
  });
});
