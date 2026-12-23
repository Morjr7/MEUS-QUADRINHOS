"use client";
import { useState } from "react";
import { enviarMensagem } from "@/lib/integracoes";
import { emailValido, focarErro } from "@/lib/validar";
import { Campo } from "./basicos";
export function FormContato() {
  const [erros, setErros] = useState<Record<string, string>>({});
  const [indo, setIndo] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  return (
    <form noValidate className="painel space-y-4 p-5 sm:p-7" onSubmit={async (e) => {
      e.preventDefault();
      const f = e.currentTarget; const d = Object.fromEntries(new FormData(f)) as Record<string, string>; const x: Record<string, string> = {};
      if (!d.nome.trim()) x.nome = "Informe seu nome.";
      if (!emailValido(d.email)) x.email = "Digite um e-mail válido, como nome@exemplo.com.";
      if (d.mensagem.trim().length < 10) x.mensagem = "Escreva pelo menos 10 caracteres.";
      setErros(x); setMsg(null);
      if (Object.keys(x).length) return focarErro(x);
      setIndo(true);
      const r = await enviarMensagem({ ...d, tipo: "contato" });
      setIndo(false);
      if (r.erro) return setMsg({ ok: false, t: r.erro });
      if (!r.enviado) return setMsg({ ok: false, t: "Sua mensagem ainda não foi enviada: a loja está em demonstração e o canal de atendimento não foi ligado." });
      f.reset();
      setMsg({ ok: true, t: "Mensagem enviada. A resposta vai para o e-mail que você informou." });
    }}>
      <Campo rotulo="Nome" name="nome" autoComplete="name" erro={erros.nome} /><Campo rotulo="E-mail" name="email" type="email" autoComplete="email" erro={erros.email} />
      <div><label htmlFor="assunto" className="mb-1.5 block text-sm font-medium">Assunto</label><select id="assunto" name="assunto" className="campo"><option>Dúvida sobre um produto</option><option>Pedido e entrega</option><option>Troca ou devolução</option><option>Outro assunto</option></select></div>
      <div><label htmlFor="mensagem" className="mb-1.5 block text-sm font-medium">Mensagem</label><textarea id="mensagem" name="mensagem" rows={5} className="campo py-2.5" aria-invalid={!!erros.mensagem} aria-describedby={erros.mensagem ? "mensagem-erro" : undefined} />{erros.mensagem && <p id="mensagem-erro" className="mt-1.5 text-sm text-red-soft">{erros.mensagem}</p>}</div>
      <div hidden aria-hidden="true"><label>Não preencha<input name="site" tabIndex={-1} autoComplete="off" /></label></div>
      <button disabled={indo} className="btn">{indo ? "Enviando..." : "Enviar mensagem"}</button>
      <p role="status" className={`text-sm ${msg?.ok ? "text-blue-soft" : "text-red-soft"}`}>{msg?.t}</p>
    </form>
  );
}
