"use client";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { Capa } from "@/components/arte/Capa";
import { SeloMQ } from "@/components/arte/SeloMQ";
import { Quantidade } from "@/components/produto/Quantidade";
import { Gaveta } from "@/components/ui/Gaveta";
import { moeda, precoFinal } from "@/lib/catalogo";
import { abrirSacola, maximo, mudarQtd, remover, useCarrinho, useSacola } from "@/lib/store";
import { FreteGratis, useTotais } from "./Resumo";

/** Carrinho lateral, aberto pelo ícone do topo. */
export function Sacola() {
  const aberta = useSacola();
  const { itens, quantidade } = useCarrinho();
  const t = useTotais();
  const fechar = () => abrirSacola(false);
  return (
    <Gaveta lado="dir" aberta={aberta} fechar={fechar} titulo={`Carrinho${quantidade ? ` (${quantidade})` : ""}`} rodape={itens.length > 0 && (
      <><div className="mb-3 flex items-baseline justify-between"><span>Total</span><strong className="text-2xl tabular-nums">{moeda(t.total)}</strong></div>
        <Link href="/checkout" onClick={fechar} className="btn min-h-13 w-full text-base">Finalizar compra</Link>
        <Link href="/carrinho" onClick={fechar} className="btn-linha mt-2 w-full">Ver carrinho completo</Link></>)}>
      {itens.length ? <><FreteGratis t={t} />
        <ul className="mt-5 divide-y divide-line border-t border-line">{itens.map(({ id, qtd, produto: p }) => (
          <li key={id} className="flex gap-3 py-4">
            <Link href={`/produto/${p.slug}`} onClick={fechar} tabIndex={-1} aria-hidden="true" className="w-16 shrink-0"><Capa produto={p} className="w-full rounded-sm" sizes="64px" /></Link>
            <div className="min-w-0 flex-1"><Link href={`/produto/${p.slug}`} onClick={fechar} className="line-clamp-2 text-sm font-semibold hover:underline">{p.nome}</Link>
              <p className="mt-0.5 text-sm font-bold tabular-nums">{moeda(precoFinal(p) * qtd)}</p>
              <div className="mt-2 flex items-center justify-between"><Quantidade valor={qtd} max={maximo(id)} mudar={(n) => mudarQtd(id, n)} nome={p.nome} /><button type="button" onClick={() => remover(id)} aria-label={`Remover ${p.nome}`} className="grid size-11 place-items-center text-mute hover:text-red-soft"><Trash2 size={18} aria-hidden /></button></div></div>
          </li>))}</ul></>
        : <div className="py-14 text-center"><SeloMQ className="mx-auto w-40 text-n6" /><p className="titulo mt-5 text-3xl">Carrinho vazio</p><p className="mt-2 text-sm text-[#c4c4c4]">Seu próximo universo está no catálogo.</p><Link href="/catalogo" onClick={fechar} className="btn mt-6">Explorar catálogo</Link></div>}
    </Gaveta>
  );
}
