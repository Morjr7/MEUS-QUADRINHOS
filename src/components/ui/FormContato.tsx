"use client";
import { useState } from "react";
import { emailValido, focarErro } from "@/lib/validar";
import { Campo } from "./basicos";
export function FormContato() {
  const [erros, setErros] = useState<Record<string, string>>({});
  const [ok, setOk] = useState(false);
  return (
    <form noValidate className="painel space-y-4 p-5 sm:p-7" onSubmit={(e) => {
      e.preventDefault();
      const f = e.currentTarget; const d = Object.fromEntries(new FormData(f)) as Record<string, string>; const x: Record<string, string> = {};
      if (!d.nome.trim()) x.nome = "Informe seu nome.";
      if (!emailValido(d.email)) x.email = "Digite um e-mail válido, como nome@exemplo.com.";
      if (d.mensagem.trim().length < 10) x.mensagem = "Escreva pelo menos 10 caracteres.";
      setErros(x); const passou = !Object.keys(x).length; setOk(passou);
      if (!passou) return focarErro(x);
      f.reset(); // TODO integração: enviar a mensagem para o atendimento.
    }}>
      <Campo rotulo="Nome" name="nome" autoComplete="name" erro={erros.nome} /><Campo rotulo="E-mail" name="email" type="email" autoComplete="email" erro={erros.email} />
      <div><label htmlFor="assunto" className="mb-1.5 block text-sm font-medium">Assunto</label><select id="assunto" name="assunto" className="campo"><option>Dúvida sobre um produto</option><option>Pedido e entrega</option><option>Troca ou devolução</option><option>Outro assunto</option></select></div>
      <div><label htmlFor="mensagem" className="mb-1.5 block text-sm font-medium">Mensagem</label><textarea id="mensagem" name="mensagem" rows={5} className="campo py-2.5" aria-invalid={!!erros.mensagem} aria-describedby={erros.mensagem ? "mensagem-erro" : undefined} />{erros.mensagem && <p id="mensagem-erro" className="mt-1.5 text-sm text-red-soft">{erros.mensagem}</p>}</div>
      <button className="btn">Enviar mensagem</button>
      <p role="status" className="text-sm text-blue-soft">{ok && "Formulário certo! Em demonstração, a mensagem não foi enviada: falta ligar o canal de atendimento."}</p>
    </form>
  );
}
