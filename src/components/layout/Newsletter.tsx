"use client";
import { useState } from "react";
import { emailValido } from "@/lib/validar";

export function Newsletter() {
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  return (
    <form noValidate onSubmit={(e) => {
      e.preventDefault();
      const f = e.currentTarget;
      const ok = emailValido(String(new FormData(f).get("news")));
      // TODO integração: enviar para a plataforma de e-mail.
      setMsg(ok ? { ok, t: "Formulário certo! Em demonstração, seu e-mail não foi guardado nem enviado." } : { ok, t: "Digite um e-mail válido, como nome@exemplo.com." });
      if (ok) f.reset();
    }}>
      <label htmlFor="news" className="mb-2 block text-sm">Receba lançamentos e ofertas por e-mail</label>
      <div className="flex gap-2">
        <input id="news" name="news" type="email" autoComplete="email" placeholder="seu@email.com" className="campo" aria-invalid={msg && !msg.ok ? true : undefined} aria-describedby="news-msg" />
        <button className="btn px-4">Assinar</button>
      </div>
      <p id="news-msg" role="status" className={`mt-2 text-sm ${msg?.ok ? "text-blue-soft" : "text-red-soft"}`}>{msg?.t}</p>
    </form>
  );
}
