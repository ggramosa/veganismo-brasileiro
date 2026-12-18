import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PRODUCTS } from "../src/lib/catalog";
import { cleanUrl } from "../src/lib/validate";

// Confere a migração que cadastra o catálogo inicial: um erro aqui quebraria o deploy.
const sql = readFileSync(new URL("../drizzle/0003_catalogo.sql", import.meta.url), "utf8");
const rows = [...sql.matchAll(/^\s+\('((?:[^']|'')+)', '([^']+)', '((?:[^']|'')*)', '[^']*', ARRAY\[([^\]]*)\]::text\[\], (NULL|'[^']+')\)/gm)];

describe("migração 0003_catalogo", () => {
  it("cadastra as 14 marcas", () => {
    expect(rows.length).toBe(14);
    expect(new Set(rows.map((r) => r[1])).size).toBe(14);
  });

  it("usa só tipos de produto que existem", () => {
    for (const r of rows) {
      const keys = r[4].split(",").map((k) => k.trim().replace(/'/g, ""));
      expect(keys.length, r[1]).toBeGreaterThan(0);
      for (const k of keys) expect(PRODUCTS, `${r[1]}: ${k}`).toHaveProperty(k);
    }
  });

  it("tem sites válidos", () => {
    for (const r of rows) {
      expect(cleanUrl(r[2]), r[1]).not.toBeNull();
      if (r[5] !== "NULL") expect(cleanUrl(r[5].slice(1, -1)), r[1]).not.toBeNull();
    }
  });
});
