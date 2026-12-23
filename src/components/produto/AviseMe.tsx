"use client";
import { BellRing } from "lucide-react";
import { useState } from "react";
import { enviarMensagem } from "@/lib/integracoes";
import type { Produto } from "@/lib/types";
import { emailValido } from "@/lib/validar";

export function AviseMe({ produto: p }: { produto: Produto }) {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [indo, setIndo] = useState(false);
  return (
    <form noValidate className="mt-5 rounded-lg border border-blue bg-blue/15 p-4" onSubmit={async (e) => {
      e.preventDefault();
      const f = e.currentTarget;
      const email = String(new FormData(f).get("email-aviso")).trim();
      if (!emailValido(email)) return setMsg({ ok: false, t: "Digite um e-mail válido, como nome@exemplo.com." });
      setIndo(true);
      const r = await enviarMensagem({ tipo: "avise-me", email, assunto: p.nome, mensagem: `Avisar quando ${p.nome} voltar ao estoque.` });
      setIndo(false);
      if (r.erro) return setMsg({ ok: false, t: r.erro });
      setMsg({ ok: true, t: r.enviado ? "Pedido registrado. Avisaremos quando esta HQ voltar." : "Formulário certo! Como a loja está em demonstração, o pedido não foi enviado nem guardado." });
      if (r.enviado) f.reset();
    }}>
      <label htmlFor="email-aviso" className="flex items-center gap-2 font-semibold"><BellRing size={18} aria-hidden className="text-blue-soft" /> Avise-me quando chegar</label>
      <div className="mt-3 flex gap-2">
        <input id="email-aviso" name="email-aviso" type="email" autoComplete="email" placeholder="seu@email.com" className="campo" aria-invalid={msg && !msg.ok ? true : undefined} aria-describedby="aviso-msg" />
        <button disabled={indo} className="btn shrink-0">{indo ? "Enviando..." : "Avisar"}</button>
      </div>
      <p id="aviso-msg" role="status" className={`mt-2 text-sm empty:hidden ${msg?.ok ? "text-blue-soft" : "text-red-soft"}`}>{msg?.t}</p>
    </form>
  );
}
