import "server-only";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { currentAdmin } from "./supabase/server";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });
export const fail = (status: number, error: string, fields?: Record<string, string>) =>
  NextResponse.json({ error, ...(fields ? { fields } : {}) }, { status });

/** Segunda verificação do login, além do proxy: cada rota de admin confere a sessão. */
export async function requireAdmin() {
  return (await currentAdmin()) ? null : fail(401, "Faça login para continuar.");
}

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json();
    return body && typeof body === "object" && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

export const parseId = (s: string) => (/^\d{1,9}$/.test(s) ? Number(s) : null);

/** Hash do IP de quem envia (nunca guardamos o IP em si), usado só para limitar envios repetidos. */
export async function ipHash() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "desconhecido";
  const data = new TextEncoder().encode(ip + (process.env.IP_HASH_SALT ?? ""));
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Buffer.from(digest).toString("hex").slice(0, 32);
}

/** Campo invisível para pessoas: se vier preenchido, é robô. */
export const isBot = (body: Record<string, unknown>) => typeof body.website === "string" && body.website !== "";
