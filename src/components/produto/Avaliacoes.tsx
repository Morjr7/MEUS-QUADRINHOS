"use client";
import { Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Estrelas } from "@/components/ui/basicos";
import { avaliacoes, avaliar, avisar, useConta } from "@/lib/store";
import type { Produto } from "@/lib/types";

export function Avaliacoes({ produto: p }: { produto: Produto }) {
  const conta = useConta();
  const lista = avaliacoes.use().filter((a) => a.produto === p.id);
  const [nota, setNota] = useState(0);
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");
  return (
    <section aria-labelledby="av" className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[20rem_1fr]">
      <div>
        <h2 id="av" className="titulo text-4xl">Avaliações</h2>
        {p.nota > 0 ? <><p className="titulo mt-4 text-7xl">{p.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}</p><Estrelas nota={p.nota} total={p.avaliacoes} className="mt-2" /><p className="mt-2 text-sm text-mute">Nota de demonstração, sem relação com vendas reais.</p></> : <p className="mt-3 text-mute">Este título ainda não tem nota.</p>}
      
        {lista.length > 0 && <div className="mt-6"><h3 className="text-sm font-semibold">Avaliações feitas neste navegador</h3><ul className="mt-2 space-y-1.5">{[5, 4, 3, 2, 1].map((n) => { const q = lista.filter((a) => a.nota === n).length; return (
          <li key={n} className="flex items-center gap-3 text-sm tabular-nums"><span className="w-20">{n} {n > 1 ? "estrelas" : "estrela"}</span><span aria-hidden="true" className="h-2 flex-1 -skew-x-12 bg-n6"><span className="block h-full bg-red" style={{ width: `${(q / lista.length) * 100}%` }} /></span><span className="w-5 text-right">{q}</span></li>); })}</ul></div>}
      </div>
      <div className="space-y-6">
        {conta ? (
          <form className="painel p-5" onSubmit={(e) => {
            e.preventDefault();
            if (!nota) return setErro("Escolha de 1 a 5 estrelas.");
            if (texto.trim().length < 10) return setErro("Conte um pouco mais: pelo menos 10 caracteres.");
            avaliar({ produto: p.id, email: conta.email, autor: conta.nome, nota, texto: texto.trim(), data: new Date().toISOString() });
            setNota(0); setTexto(""); setErro("");
            avisar({ texto: "Avaliação publicada", detalhe: p.nome });
          }}>
            <fieldset><legend className="mb-1 font-semibold">O que você achou?</legend>
              <div className="flex">{[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="grid size-11 cursor-pointer place-items-center rounded-lg has-focus-visible:outline-3 has-focus-visible:outline-blue-soft">
                  <input type="radio" name="nota" value={n} checked={nota === n} onChange={() => setNota(n)} className="sr-only" aria-label={`${n} ${n > 1 ? "estrelas" : "estrela"}`} />
                  <Star size={28} aria-hidden className={n <= nota ? "fill-red text-red" : "text-[#8a8a8a]"} />
                </label>))}</div>
            </fieldset>
            <label htmlFor="coment" className="mt-3 mb-1.5 block text-sm font-medium">Comentário</label>
            <textarea id="coment" value={texto} onChange={(e) => setTexto(e.target.value)} rows={3} maxLength={1000} className="campo py-2.5" />
            {erro && <p role="alert" className="mt-2 text-sm text-red-soft">{erro}</p>}
            <button className="btn mt-4">Publicar avaliação</button>
          </form>
        ) : <p className="painel p-5"><Link href={`/conta?voltar=/produto/${p.slug}`} className="link">Entre na sua conta</Link> para avaliar esta HQ.</p>}
        {lista.length ? <ul className="space-y-4">{lista.map((a) => (
          <li key={a.email} className="border-b border-line pb-4"><Estrelas nota={a.nota} /><p className="mt-2 break-words">{a.texto}</p><p className="mt-2 text-sm text-mute">{a.autor}, {new Date(a.data).toLocaleDateString("pt-BR")}</p></li>
        ))}</ul> : <p className="text-[#c4c4c4]">Nenhum comentário por enquanto. Que tal escrever o primeiro?</p>}
      </div>
    </section>
  );
}
