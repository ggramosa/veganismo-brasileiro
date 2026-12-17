"use client";

import { useState } from "react";
import Field from "../field";
import ProductChecks from "../product-checks";

type Errors = Record<string, string>;
const empty = { name: "", url: "", veganSource: "", note: "", contact: "", website: "" };

export default function SuggestForm() {
  const [v, setV] = useState(empty);
  const [products, setProducts] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV({ ...v, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setErrors({});
    try {
      const res = await fetch("/api/sugestoes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...v, products }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setState("sent");
        return;
      }
      setErrors(data.fields ?? {});
      setMessage(data.error ?? "Não foi possível enviar. Tente de novo.");
      setState("error");
    } catch {
      setMessage("Sem conexão. Tente de novo.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="notice" role="status">
        <p style={{ margin: "0 0 12px" }}>Obrigada! Sua sugestão foi recebida e vai ser conferida antes de entrar no guia.</p>
        <button className="btn ghost sm" onClick={() => { setV(empty); setProducts([]); setState("idle"); }}>
          Sugerir outra marca
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      {state === "error" && <div className="notice bad" role="alert">{message}</div>}
      <Field id="name" label="Nome da marca" error={errors.name}>
        {(a) => <input type="text" {...a} required maxLength={80} value={v.name} onChange={set("name")} />}
      </Field>
      <Field id="url" label="Site oficial" hint="Ex.: marca.com.br" error={errors.url}>
        {(a) => <input type="url" {...a} required inputMode="url" value={v.url} onChange={set("url")} />}
      </Field>
      <fieldset>
        <legend>O que a marca faz? (opcional)</legend>
        <ProductChecks value={products} onChange={setProducts} invalid={!!errors.products} />
        {errors.products && <p className="err">{errors.products}</p>}
      </fieldset>
      <Field id="veganSource" label="Onde a marca diz que é 100% vegana? (opcional)"
        hint="Link da página do site oficial que afirma isso." error={errors.veganSource}>
        {(a) => <input type="url" {...a} inputMode="url" value={v.veganSource} onChange={set("veganSource")} />}
      </Field>
      <Field id="note" label="Comentário (opcional)" error={errors.note}>
        {(a) => <textarea {...a} maxLength={1000} value={v.note} onChange={set("note")} />}
      </Field>
      <Field id="contact" label="Seu nome ou e-mail (opcional)" hint="Só para eu poder agradecer ou tirar dúvidas."
        error={errors.contact}>
        {(a) => <input type="text" {...a} maxLength={120} autoComplete="email" value={v.contact} onChange={set("contact")} />}
      </Field>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
      </div>
      <button className="btn" disabled={state === "sending"}>
        {state === "sending" ? "Enviando…" : "Enviar sugestão"}
      </button>
    </form>
  );
}
