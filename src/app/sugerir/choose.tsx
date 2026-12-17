"use client";

import { useState } from "react";
import SuggestForm from "./form";
import MessageForm from "./message-form";

export type Kind = "marca" | "geral";

const LEADS: Record<Kind, React.ReactNode> = {
  marca: <>Conhece uma marca brasileira em que <strong>todos</strong> os produtos são veganos? Conte pra gente.
    Cada sugestão é conferida no site oficial da marca antes de entrar no guia.</>,
  geral: <>Tem uma ideia para o guia, achou algo errado ou sentiu falta de alguma coisa? Escreva aqui.</>,
};

export default function Choose({ initial }: { initial: Kind }) {
  const [kind, setKind] = useState<Kind>(initial);
  const pick = (k: Kind) => {
    setKind(k);
    history.replaceState(null, "", k === "geral" ? "/sugerir?tipo=geral" : "/sugerir");
  };
  return (
    <>
      <div className="checks kind" role="radiogroup" aria-label="O que você quer sugerir?">
        <label><input type="radio" name="kind" checked={kind === "marca"} onChange={() => pick("marca")} /> Uma marca</label>
        <label><input type="radio" name="kind" checked={kind === "geral"} onChange={() => pick("geral")} /> Outra sugestão para o site</label>
      </div>
      <p className="lead">{LEADS[kind]}</p>
      {kind === "marca" ? <SuggestForm /> : <MessageForm />}
    </>
  );
}
