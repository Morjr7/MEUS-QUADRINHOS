"use client";
import { ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Capa } from "@/components/arte/Capa";
import { BotaoCarrinho } from "@/components/produto/Acoes";
import { disponibilidade, moeda, precoFinal, produtos } from "@/lib/catalogo";
import type { Produto } from "@/lib/types";

type Resposta = { nome: string; pontos: (p: Produto) => number };
const tem = (...cs: string[]) => (p: Produto) => cs.filter((c) => p.categorias.includes(c)).length * 3;
const perguntas: { texto: string; opcoes: Resposta[] }[] = [
  { texto: "O que você quer sentir hoje?", opcoes: [
    { nome: "Adrenalina", pontos: tem("super-herois", "aventura") }, { nome: "Medo", pontos: tem("terror") },
    { nome: "Um nó na cabeça", pontos: tem("ficcao-cientifica", "suspense") }, { nome: "Um nó na garganta", pontos: tem("graphic-novels") }] },
  { texto: "Em que mundo você entraria?", opcoes: [
    { nome: "Marvel", pontos: (p) => (p.editora === "marvel" ? 6 : 0) }, { nome: "DC", pontos: (p) => (p.editora === "dc-comics" ? 6 : 0) },
    { nome: "Japão dos mangás", pontos: (p) => (p.categorias.includes("mangas") ? 6 : 0) }, { nome: "Longe dos heróis", pontos: (p) => (["super-herois", "mangas"].some((c) => p.categorias.includes(c)) ? 0 : 6) }] },
  { texto: "Quanto você quer investir?", opcoes: [
    { nome: "Até R$ 60", pontos: (p) => (precoFinal(p) <= 60 ? 5 : -4) }, { nome: "Até R$ 120", pontos: (p) => (precoFinal(p) <= 120 ? 3 : -4) }, { nome: "Quero peça de estante", pontos: (p) => (precoFinal(p) >= 100 ? 5 : 0) }] },
];

export function Quiz() {
  const [r, setR] = useState<number[]>([]);
  const titulo = useRef<HTMLHeadingElement>(null);
  const ir = (n: number[]) => { setR(n); requestAnimationFrame(() => titulo.current?.focus({ preventScroll: true })); };
  const fim = r.length === perguntas.length;
  const lista = fim
    ? produtos.filter((p) => disponibilidade(p) !== "esgotado")
        .map((p) => ({ p, n: r.reduce((s, o, i) => s + perguntas[i].opcoes[o].pontos(p), p.vendas / 1000) }))
        .sort((a, b) => b.n - a.n).slice(0, 3).map((x) => x.p)
    : [];
  return (
    <section className="caixa py-14">
      <div className="relative isolate overflow-hidden rounded-xl border-4 border-white bg-red">
        <div aria-hidden="true" className="reticula absolute inset-y-0 right-0 -z-10 w-2/3 -scale-x-100 text-black opacity-40" />
        <div className="grid grid-cols-[minmax(0,1fr)] min-h-96 items-center gap-8 p-5 sm:p-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <p className="titulo text-5xl sm:text-6xl">Não sabe o que ler?</p>
            <p className="mt-4 max-w-sm text-lg">Responda três perguntas e receba três HQs do catálogo.</p>
            <div role="img" aria-label={fim ? "Teste concluído" : `Pergunta ${r.length + 1} de ${perguntas.length}`} className="mt-6 flex -skew-x-12 gap-2">{perguntas.map((_, i) => <span key={i} className={`h-2.5 w-14 ${i < r.length ? "bg-white" : i === r.length ? "bg-ink" : "bg-ink/35"}`} />)}</div>
          </div>
          <div className="rounded-xl bg-ink p-5 sm:p-8">
            <h2 ref={titulo} tabIndex={-1} className="titulo text-3xl outline-none sm:text-4xl">{fim ? "Leia estas" : perguntas[r.length].texto}</h2>
            {fim ? (
              <ul className="mt-6 grid gap-4 sm:grid-cols-3">{lista.map((p) => (
                <li key={p.id} className="flex gap-4 sm:flex-col"><Link href={`/produto/${p.slug}`} tabIndex={-1} aria-hidden="true" className="w-24 shrink-0 sm:w-full"><Capa produto={p} className="w-full rounded-md" /></Link>
                  <div className="flex min-w-0 flex-1 flex-col"><h3 className="text-sm font-semibold"><Link href={`/produto/${p.slug}`} className="hover:underline">{p.nome}</Link></h3><p className="mt-1 mb-3 font-bold tabular-nums">{moeda(precoFinal(p))}</p><BotaoCarrinho produto={p} className="mt-auto self-start sm:self-stretch" /></div></li>))}</ul>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">{perguntas[r.length].opcoes.map((o, i) => <button key={o.nome} type="button" onClick={() => ir([...r, i])} className="titulo min-h-16 rounded-lg border border-[#555] bg-n2 px-5 text-left text-2xl transition-colors hover:border-blue-soft hover:bg-blue">{o.nome}</button>)}</div>
            )}
            {r.length > 0 && <button type="button" onClick={() => ir(fim ? [] : r.slice(0, -1))} className="mt-5 flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-soft hover:text-white">{fim ? <><RotateCcw size={16} aria-hidden /> Refazer o teste</> : <><ArrowLeft size={16} aria-hidden /> Voltar</>}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
