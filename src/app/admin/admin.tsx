"use client";

import { useCallback, useEffect, useState } from "react";
import { label } from "@/lib/catalog";
import Field from "../field";
import ProductChecks from "../product-checks";

type Brand = {
  id: number; name: string; url: string; description: string; aliases: string;
  products: string[]; veganSource: string | null; published: boolean; updatedAt: string;
};
type Suggestion = {
  id: number; name: string; url: string; products: string[]; veganSource: string | null;
  note: string; contact: string | null; status: "pendente" | "aprovada" | "recusada";
  brandId: number | null; createdAt: string;
};
type Message = { id: number; message: string; contact: string | null; status: "nova" | "lida"; createdAt: string; readAt: string | null };
type Draft = Omit<Brand, "id" | "updatedAt" | "veganSource"> & { veganSource: string };
type Editing = { kind: "new" } | { kind: "brand"; id: number } | { kind: "approve"; suggestion: Suggestion };

const blank: Draft = { name: "", url: "", description: "", aliases: "", products: [], veganSource: "", published: true };
const date = (s: string) => new Date(s).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });

async function api<T>(url: string, init?: RequestInit): Promise<{ ok: true; data: T } | { ok: false; error: string; fields?: Record<string, string> }> {
  const res = await fetch(url, { ...init, headers: { "content-type": "application/json", ...init?.headers } });
  if (res.status === 401) { location.href = "/admin/entrar"; return { ok: false, error: "Sessão expirada." }; }
  const body = await res.json().catch(() => ({}));
  return res.ok ? { ok: true, data: body as T } : { ok: false, error: body.error ?? "Algo deu errado.", fields: body.fields };
}

function BrandForm({ title, initial, submitLabel, onSubmit, onCancel }: {
  title: string; initial: Draft; submitLabel: string;
  onSubmit: (d: Draft) => Promise<Record<string, string> | string | null>; onCancel: () => void;
}) {
  const [d, setD] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setD({ ...d, [k]: e.target.value });

  return (
    <form className="sheet form" style={{ maxWidth: "none" }} onSubmit={async (e) => {
      e.preventDefault();
      setBusy(true);
      const r = await onSubmit(d);
      setBusy(false);
      if (typeof r === "string") { setMsg(r); setErrors({}); }
      else if (r) { setErrors(r); setMsg("Confira os campos destacados."); }
    }}>
      <h2 className="d">{title}</h2>
      {msg && <div className="notice bad" role="alert">{msg}</div>}
      <Field id="b-name" label="Nome" error={errors.name}>{(a) => <input type="text" {...a} value={d.name} onChange={set("name")} />}</Field>
      <Field id="b-url" label="Site oficial" error={errors.url}>{(a) => <input type="url" {...a} value={d.url} onChange={set("url")} />}</Field>
      <Field id="b-desc" label="Descrição curta" hint="Até 240 caracteres. Aparece no resultado da busca." error={errors.description}>
        {(a) => <textarea {...a} maxLength={240} value={d.description} onChange={set("description")} style={{ minHeight: 70 }} />}
      </Field>
      <Field id="b-alias" label="Apelidos para a busca" hint="Separados por espaço, ex.: lola lolla" error={errors.aliases}>
        {(a) => <input type="text" {...a} value={d.aliases} onChange={set("aliases")} />}
      </Field>
      <Field id="b-src" label="Fonte vegana" hint="Página do site oficial onde a marca diz que tudo é vegano." error={errors.veganSource}>
        {(a) => <input type="url" {...a} value={d.veganSource} onChange={set("veganSource")} />}
      </Field>
      <fieldset>
        <legend>Tipos de produto</legend>
        <ProductChecks value={d.products} onChange={(products) => setD({ ...d, products })} invalid={!!errors.products} />
        {errors.products && <p className="err">{errors.products}</p>}
      </fieldset>
      <div className="checks">
        <label><input type="checkbox" checked={d.published} onChange={(e) => setD({ ...d, published: e.target.checked })} /> Publicada no site</label>
      </div>
      <div className="row2">
        <button className="btn" disabled={busy}>{busy ? "Salvando…" : submitLabel}</button>
        <button type="button" className="btn ghost" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

export default function Admin() {
  const [tab, setTab] = useState<"sugestoes" | "mensagens" | "marcas">("sugestoes");
  const [msgStatus, setMsgStatus] = useState<Message["status"]>("nova");
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [unread, setUnread] = useState(0);
  const [status, setStatus] = useState<Suggestion["status"]>("pendente");
  const [brands, setBrands] = useState<Brand[] | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestion[] | null>(null);
  const [pending, setPending] = useState(0);
  const [editing, setEditing] = useState<Editing | null>(null);
  const [flash, setFlash] = useState("");

  const load = useCallback(async () => {
    const [b, s, p, m, u] = await Promise.all([
      api<Brand[]>("/api/admin/marcas"),
      api<Suggestion[]>(`/api/admin/sugestoes?status=${status}`),
      api<Suggestion[]>("/api/admin/sugestoes?status=pendente"),
      api<Message[]>(`/api/admin/mensagens?status=${msgStatus}`),
      api<Message[]>("/api/admin/mensagens?status=nova"),
    ]);
    if (b.ok) setBrands(b.data);
    if (s.ok) setSuggestions(s.data);
    if (p.ok) setPending(p.data.length);
    if (m.ok) setMessages(m.data);
    if (u.ok) setUnread(u.data.length);
  }, [status, msgStatus]);
  useEffect(() => { load(); }, [load]);

  const done = (text: string) => { setEditing(null); setFlash(text); load(); window.scrollTo({ top: 0 }); };
  const toBody = (d: Draft) => JSON.stringify({ ...d, veganSource: d.veganSource || null });

  async function saveBrand(d: Draft) {
    const isNew = editing?.kind === "new";
    const r = await api<Brand>(isNew ? "/api/admin/marcas" : `/api/admin/marcas/${(editing as { id: number }).id}`,
      { method: isNew ? "POST" : "PATCH", body: toBody(d) });
    if (!r.ok) return r.fields ?? r.error;
    done(isNew ? `“${r.data.name}” cadastrada.` : `“${r.data.name}” atualizada.`);
    return null;
  }

  async function approve(d: Draft) {
    const s = (editing as { suggestion: Suggestion }).suggestion;
    const r = await api(`/api/admin/sugestoes/${s.id}`, { method: "PATCH", body: JSON.stringify({ acao: "aprovar", marca: { ...d, veganSource: d.veganSource || null } }) });
    if (!r.ok) return r.fields ?? r.error;
    done(`“${d.name}” aprovada e publicada.`);
    return null;
  }

  async function review(s: Suggestion, acao: "recusar" | "reabrir") {
    const r = await api(`/api/admin/sugestoes/${s.id}`, { method: "PATCH", body: JSON.stringify({ acao }) });
    setFlash(r.ok ? (acao === "recusar" ? `Sugestão “${s.name}” recusada.` : `Sugestão “${s.name}” voltou para pendente.`) : r.error);
    load();
  }

  async function mark(m: Message, acao: "lida" | "nova") {
    const r = await api(`/api/admin/mensagens/${m.id}`, { method: "PATCH", body: JSON.stringify({ acao }) });
    setFlash(r.ok ? (acao === "lida" ? "Mensagem marcada como lida." : "Mensagem voltou para novas.") : r.error);
    load();
  }

  async function removeMessage(m: Message) {
    if (!confirm("Apagar esta mensagem? Isso não pode ser desfeito.")) return;
    const r = await api(`/api/admin/mensagens/${m.id}`, { method: "DELETE" });
    setFlash(r.ok ? "Mensagem apagada." : r.error);
    load();
  }

  async function remove(b: Brand) {
    if (!confirm(`Excluir “${b.name}” do guia? Isso não pode ser desfeito.`)) return;
    const r = await api(`/api/admin/marcas/${b.id}`, { method: "DELETE" });
    setFlash(r.ok ? `“${b.name}” excluída.` : r.error);
    load();
  }

  if (editing) {
    if (editing.kind === "approve") {
      const s = editing.suggestion;
      return <BrandForm title={`Aprovar ${s.name}`} submitLabel="Aprovar e publicar" onCancel={() => setEditing(null)} onSubmit={approve}
        initial={{ ...blank, name: s.name, url: s.url, products: s.products, veganSource: s.veganSource ?? "" }} />;
    }
    const b = editing.kind === "brand" ? brands?.find((x) => x.id === editing.id) : undefined;
    return <BrandForm title={b ? `Editar ${b.name}` : "Nova marca"} submitLabel={b ? "Salvar" : "Cadastrar"}
      onCancel={() => setEditing(null)} onSubmit={saveBrand}
      initial={b ? { ...b, veganSource: b.veganSource ?? "" } : blank} />;
  }

  return (
    <>
      {flash && <div className="notice" role="status" style={{ marginBottom: 20 }}>{flash}</div>}
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "sugestoes"} onClick={() => setTab("sugestoes")}>
          Marcas sugeridas {pending > 0 && <sup>{pending}</sup>}
        </button>
        <button role="tab" aria-selected={tab === "mensagens"} onClick={() => setTab("mensagens")}>
          Outras sugestões {unread > 0 && <sup>{unread}</sup>}
        </button>
        <button role="tab" aria-selected={tab === "marcas"} onClick={() => setTab("marcas")}>
          Marcas no guia {brands && <sup>{brands.length}</sup>}
        </button>
      </div>

      {tab === "sugestoes" ? (
        <section role="tabpanel">
          <div className="bar">
            <div className="checks" role="radiogroup" aria-label="Situação">
              {(["pendente", "aprovada", "recusada"] as const).map((s) => (
                <label key={s}><input type="radio" name="status" checked={status === s} onChange={() => setStatus(s)} />
                  {s === "pendente" ? "Pendentes" : s === "aprovada" ? "Aprovadas" : "Recusadas"}</label>
              ))}
            </div>
          </div>
          {!suggestions ? <p>Carregando…</p> : suggestions.length === 0 ? <p className="empty">Nenhuma sugestão aqui.</p> : (
            <ul className="list">
              {suggestions.map((s) => (
                <li key={s.id} className="item">
                  <div>
                    <h3>{s.name}</h3>
                    <p><a href={s.url} target="_blank" rel="noopener">{s.url}</a></p>
                    {s.veganSource && <p>Fonte vegana: <a href={s.veganSource} target="_blank" rel="noopener">{s.veganSource}</a></p>}
                    {s.products.length > 0 && <p>Produtos: {s.products.map(label).join(", ")}</p>}
                    {s.note && <p>“{s.note}”</p>}
                    <p className="meta">Enviada em {date(s.createdAt)}{s.contact ? ` por ${s.contact}` : ""}</p>
                  </div>
                  <div className="acts">
                    {s.status === "pendente" && <>
                      <button className="btn sm" onClick={() => setEditing({ kind: "approve", suggestion: s })}>Revisar e aprovar</button>
                      <button className="btn ghost sm" onClick={() => review(s, "recusar")}>Recusar</button>
                    </>}
                    {s.status === "recusada" && <button className="btn ghost sm" onClick={() => review(s, "reabrir")}>Reabrir</button>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : tab === "mensagens" ? (
        <section role="tabpanel">
          <div className="bar">
            <div className="checks" role="radiogroup" aria-label="Situação">
              {(["nova", "lida"] as const).map((s) => (
                <label key={s}><input type="radio" name="msgStatus" checked={msgStatus === s} onChange={() => setMsgStatus(s)} />
                  {s === "nova" ? "Novas" : "Lidas"}</label>
              ))}
            </div>
          </div>
          {!messages ? <p>Carregando…</p> : messages.length === 0 ? <p className="empty">Nenhuma mensagem aqui.</p> : (
            <ul className="list">
              {messages.map((m) => (
                <li key={m.id} className="item">
                  <div>
                    <p className="msg">{m.message}</p>
                    <p className="meta">Enviada em {date(m.createdAt)}{m.contact ? ` por ${m.contact}` : ""}</p>
                  </div>
                  <div className="acts">
                    {m.status === "nova"
                      ? <button className="btn sm" onClick={() => mark(m, "lida")}>Marcar como lida</button>
                      : <button className="btn ghost sm" onClick={() => mark(m, "nova")}>Marcar como nova</button>}
                    <button className="btn ghost sm" onClick={() => removeMessage(m)}>Apagar</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <section role="tabpanel">
          <div className="bar">
            <p>Só entram marcas brasileiras em que todos os produtos são veganos.</p>
            <button className="btn" onClick={() => setEditing({ kind: "new" })}>Nova marca</button>
          </div>
          {!brands ? <p>Carregando…</p> : (
            <ul className="list">
              {brands.map((b) => (
                <li key={b.id} className="item">
                  <div>
                    <h3>{b.name}{!b.published && <span className="tag off">Oculta</span>}</h3>
                    <p>{b.description}</p>
                    <p className="meta">{b.products.map(label).join(", ")} · atualizada em {date(b.updatedAt)}</p>
                  </div>
                  <div className="acts">
                    <button className="btn ghost sm" onClick={() => setEditing({ kind: "brand", id: b.id })}>Editar</button>
                    <button className="btn ghost sm" onClick={() => remove(b)}>Excluir</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  );
}
