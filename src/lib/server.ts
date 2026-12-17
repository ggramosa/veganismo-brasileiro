import "server-only";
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
