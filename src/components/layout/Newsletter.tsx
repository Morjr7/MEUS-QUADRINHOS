"use client";
import { useState } from "react";
import { enviarMensagem } from "@/lib/integracoes";
import { emailValido } from "@/lib/validar";

export function Newsletter() {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [indo, setIndo] = useState(false);
  return (
    <form noValidate onSubmit={async (e) => {
      e.preventDefault();
      const f = e.currentTarget, d = new FormData(f), email = String(d.get("news"));
      if (!emailValido(email)) return setMsg({ ok: false, t: "Digite um e-mail válido, como nome@exemplo.com." });
      setIndo(true); setMsg(null);
      const r = await enviarMensagem({ tipo: "newsletter", email, site: String(d.get("site") ?? "") });
      setIndo(false);
      if (r.erro) return setMsg({ ok: false, t: r.erro });
      if (!r.enviado) return setMsg({ ok: false, t: "Seu cadastro ainda não foi feito: a loja está em demonstração e o envio de e-mails não foi ligado." });
      f.reset();
      setMsg({ ok: true, t: "Pedido de inscrição enviado. As novidades vão para o seu e-mail." });
    }}>
      <label htmlFor="news" className="mb-2 block text-sm">Receba lançamentos e ofertas por e-mail</label>
      <div className="flex gap-2">
        <input id="news" name="news" type="email" autoComplete="email" placeholder="seu@email.com" className="campo" aria-invalid={msg && !msg.ok ? true : undefined} aria-describedby="news-msg" />
        <button disabled={indo} className="btn px-4">{indo ? "Enviando..." : "Assinar"}</button>
      </div>
      <div hidden aria-hidden="true"><label>Não preencha<input name="site" tabIndex={-1} autoComplete="off" /></label></div>
      <p id="news-msg" role="status" className={`mt-2 text-sm ${msg?.ok ? "text-blue-soft" : "text-red-soft"}`}>{msg?.t}</p>
    </form>
  );
}
