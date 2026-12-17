"use client";

import { useState } from "react";
import Field from "../field";

const empty = { message: "", contact: "", website: "" };

export default function MessageForm() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [notice, setNotice] = useState("");
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV({ ...v, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setErrors({});
    try {
      const res = await fetch("/api/mensagens", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(v),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setState("sent"); return; }
      setErrors(data.fields ?? {});
      setNotice(data.error ?? "Não foi possível enviar. Tente de novo.");
      setState("error");
    } catch {
      setNotice("Sem conexão. Tente de novo.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="notice" role="status">
        <p style={{ margin: "0 0 12px" }}>Obrigada! Sua sugestão chegou e vou ler com carinho.</p>
        <button className="btn ghost sm" onClick={() => { setV(empty); setState("idle"); }}>Enviar outra</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      {state === "error" && <div className="notice bad" role="alert">{notice}</div>}
      <Field id="message" label="Sua sugestão" hint="Uma ideia para o site, uma correção, um produto que faltou na busca…"
        error={errors.message}>
        {(a) => <textarea {...a} required maxLength={2000} value={v.message} onChange={set("message")} style={{ minHeight: 160 }} />}
      </Field>
      <Field id="m-contact" label="Seu nome ou e-mail (opcional)" hint="Só se quiser uma resposta." error={errors.contact}>
        {(a) => <input type="text" {...a} maxLength={120} autoComplete="email" value={v.contact} onChange={set("contact")} />}
      </Field>
      <div className="hp" aria-hidden="true">
        <label htmlFor="m-website">Não preencha este campo</label>
        <input id="m-website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
      </div>
      <button className="btn" disabled={state === "sending"}>
        {state === "sending" ? "Enviando…" : "Enviar sugestão"}
      </button>
    </form>
  );
}
