import { PRODUCTS } from "./catalog";

type Errors = Record<string, string>;
type Result<T> = { ok: true; data: T } | { ok: false; errors: Errors };

const str = (v: unknown) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "");

/** Aceita "marca.com.br" e devolve "https://marca.com.br". Recusa o que não for http(s). */
export function cleanUrl(v: unknown): string | null {
  let s = str(v);
  if (!s) return null;
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) return null;
    return u.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

function products(v: unknown): string[] | null {
  if (!Array.isArray(v)) return null;
  const keys = [...new Set(v.filter((k): k is string => typeof k === "string"))];
  return keys.every((k) => k in PRODUCTS) ? keys : null;
}

export type BrandInput = {
  name: string;
  url: string;
  description: string;
  aliases: string;
  products: string[];
  veganSource: string | null;
  published: boolean;
};

export function parseBrand(body: Record<string, unknown>): Result<BrandInput> {
  const e: Errors = {};
  const name = str(body.name);
  const url = cleanUrl(body.url);
  const description = str(body.description);
  const aliases = str(body.aliases).toLowerCase();
  const prods = products(body.products);
  const veganSource = body.veganSource ? cleanUrl(body.veganSource) : null;

  if (name.length < 2 || name.length > 80) e.name = "Nome entre 2 e 80 caracteres.";
  if (!url) e.url = "Informe um endereço de site válido.";
  if (description.length < 10 || description.length > 240) e.description = "Descrição entre 10 e 240 caracteres.";
  if (aliases.length > 120) e.aliases = "Apelidos com até 120 caracteres.";
  if (!prods || prods.length === 0) e.products = "Marque ao menos um tipo de produto.";
  if (body.veganSource && !veganSource) e.veganSource = "Link da fonte inválido.";

  if (Object.keys(e).length) return { ok: false, errors: e };
  return {
    ok: true,
    data: {
      name, url: url!, description, aliases, products: prods!, veganSource,
      published: body.published === undefined ? true : body.published === true,
    },
  };
}

export type SuggestionInput = {
  name: string;
  url: string;
  products: string[];
  veganSource: string | null;
  note: string;
  contact: string | null;
};

export function parseSuggestion(body: Record<string, unknown>): Result<SuggestionInput> {
  const e: Errors = {};
  const name = str(body.name);
  const url = cleanUrl(body.url);
  const prods = products(body.products ?? []);
  const veganSource = body.veganSource ? cleanUrl(body.veganSource) : null;
  const note = typeof body.note === "string" ? body.note.trim() : "";
  const contact = str(body.contact) || null;

  if (name.length < 2 || name.length > 80) e.name = "Escreva o nome da marca.";
  if (!url) e.url = "Informe o site oficial da marca.";
  if (!prods) e.products = "Tipo de produto inválido.";
  if (body.veganSource && !veganSource) e.veganSource = "Link inválido.";
  if (note.length > 1000) e.note = "Use até 1000 caracteres.";
  if (contact && contact.length > 120) e.contact = "Use até 120 caracteres.";

  if (Object.keys(e).length) return { ok: false, errors: e };
  return { ok: true, data: { name, url: url!, products: prods!, veganSource, note, contact } };
}

export type MessageInput = { message: string; contact: string | null };

export function parseMessage(body: Record<string, unknown>): Result<MessageInput> {
  const e: Errors = {};
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const contact = str(body.contact) || null;
  if (message.length < 5) e.message = "Escreva sua sugestão.";
  else if (message.length > 2000) e.message = "Use até 2000 caracteres.";
  if (contact && contact.length > 120) e.contact = "Use até 120 caracteres.";
  if (Object.keys(e).length) return { ok: false, errors: e };
  return { ok: true, data: { message, contact } };
}
