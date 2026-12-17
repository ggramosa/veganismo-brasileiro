"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const failed = useSearchParams().get("erro") === "link";
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    await fetch("/api/admin/link", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    setState("sent");
  }

  if (state === "sent") {
    return (
      <div className="notice" role="status">
        Se este e-mail tiver acesso ao painel, um link de entrada acabou de ser enviado. Abra o e-mail neste
        mesmo navegador.
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} style={{ maxWidth: 420 }}>
      {failed && <div className="notice bad" role="alert">O link expirou ou já foi usado. Peça um novo.</div>}
      <div>
        <label htmlFor="email">E-mail</label>
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Enviando…" : "Receber link de acesso"}</button>
    </form>
  );
}
