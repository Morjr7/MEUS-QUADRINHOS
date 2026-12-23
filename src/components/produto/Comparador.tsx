"use client";
import { Scale, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Capa } from "@/components/arte/Capa";
import { Estrelas, Vazio } from "@/components/ui/basicos";
import { nomeDe } from "@/data/taxonomia";
import { buscarPorId, disponibilidade, moeda, precoFinal } from "@/lib/catalogo";
import { alternarComparar, limparComparar, useComparar, usePronto } from "@/lib/store";
import type { Produto } from "@/lib/types";
import { BotaoCarrinho } from "./Acoes";

export function BotaoComparar({ produto: p, className = "" }: { produto: Produto; className?: string }) {
  const on = useComparar().includes(p.id);
  return <button type="button" aria-pressed={on} aria-label={`Comparar ${p.nome}`} onClick={() => alternarComparar(p.id)} className={`flex min-h-11 items-center gap-2 text-sm ${on ? "font-semibold text-blue-soft" : "text-[#c4c4c4] hover:text-white"} ${className}`}><Scale size={16} aria-hidden /> {on ? "Comparando" : "Comparar"}</button>;
}

export function BarraComparar() {
  const ids = useComparar();
  const path = usePathname();
  if (!ids.length || ["/comparar", "/checkout", "/pedido", "/carrinho", "/conta", "/rastrear", "/contato"].includes(path)) return null;
  return (
    <div role="region" aria-label="Comparação" className={`fixed left-3 z-30 flex items-center gap-1 rounded-xl border border-blue bg-n2 p-1.5 pl-4 shadow-2xl shadow-black lg:bottom-5 lg:left-5 ${path.startsWith("/produto/") ? "bottom-36" : "bottom-18"}`}>
      <span className="text-sm">{ids.length} {ids.length > 1 ? "HQs" : "HQ"}</span><Link href="/comparar" className="btn ml-2 px-4"><Scale size={16} aria-hidden /> Comparar</Link>
      <button type="button" onClick={limparComparar} aria-label="Limpar comparação" className="grid size-11 place-items-center text-mute hover:text-white"><X size={18} aria-hidden /></button>
    </div>
  );
}

export function Comparador() {
  const pronto = usePronto();
  const lista = useComparar().flatMap((id) => buscarPorId(id) ?? []);
  if (!pronto) return <div className="pulsa h-96 rounded-xl bg-n3" role="status"><span className="sr-only">Carregando</span></div>;
  if (!lista.length) return <Vazio titulo="Nada para comparar" texto="Toque em Comparar nos cards do catálogo para colocar até 4 HQs lado a lado."><Link href="/catalogo" className="btn">Ir ao catálogo</Link></Vazio>;
  const menor = Math.min(...lista.map(precoFinal));
  const linhas: [string, (p: Produto) => React.ReactNode][] = [
    ["Preço", (p) => <strong className={`text-lg tabular-nums ${lista.length > 1 && precoFinal(p) === menor ? "text-blue-soft" : ""}`}>{moeda(precoFinal(p))}{lista.length > 1 && precoFinal(p) === menor && <span className="block text-xs font-medium">Menor preço</span>}</strong>],
    ["Avaliação", (p) => <Estrelas nota={p.nota} total={p.avaliacoes || undefined} />], ["Editora", (p) => nomeDe(p.editora)], ["Roteiro", (p) => p.roteirista], ["Arte", (p) => p.ilustrador],
    ["Formato", (p) => nomeDe(p.formato)], ["Publicação original", (p) => p.ano], ["Categorias", (p) => p.categorias.map(nomeDe).join(", ")], ["Disponibilidade", (p) => nomeDe(disponibilidade(p))], ["História", (p) => <span className="text-[#c4c4c4]">{p.descricao}</span>],
  ];
  return (
    <><div className="relative overflow-x-auto pt-3"><table className="w-full border-collapse text-left text-sm" style={{ minWidth: `${7 + lista.length * 11}rem` }}>
      <caption className="sr-only">Comparação de HQs</caption>
      <thead><tr><th className="w-28 sm:w-44"><span className="sr-only">Característica</span></th>{lista.map((p) => <th key={p.id} scope="col" className="p-3 align-top font-normal"><div className="relative w-32 sm:w-44"><Link href={`/produto/${p.slug}`}><Capa produto={p} className="w-full rounded-lg" /><span className="mt-3 block font-semibold hover:underline">{p.nome}</span></Link><button type="button" onClick={() => alternarComparar(p.id)} aria-label={`Tirar ${p.nome}`} className="absolute -top-3 -right-3 grid size-10 place-items-center rounded-full border border-white/30 bg-ink hover:border-red"><X size={17} aria-hidden /></button></div></th>)}</tr></thead>
      <tbody>{linhas.map(([n, f]) => <tr key={n} className="border-t border-line"><th scope="row" className="sticky left-0 z-10 bg-ink py-3 pr-3 align-top font-medium text-mute">{n}</th>{lista.map((p) => <td key={p.id} className="p-3 align-top">{f(p)}</td>)}</tr>)}<tr className="border-t border-line"><td />{lista.map((p) => <td key={p.id} className="p-3"><BotaoCarrinho produto={p} className="w-full" /></td>)}</tr></tbody>
    </table></div><button type="button" onClick={limparComparar} className="btn-linha mt-6">Limpar comparação</button></>
  );
}
