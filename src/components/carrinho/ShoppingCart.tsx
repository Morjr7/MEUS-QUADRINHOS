"use client";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { Capa } from "@/components/arte/Capa";
import { Quantidade } from "@/components/produto/Quantidade";
import { Vazio } from "@/components/ui/basicos";
import { nomeDe } from "@/data/taxonomia";
import { moeda, precoFinal } from "@/lib/catalogo";
import { validarItens } from "@/lib/comercial";
import { cupomAtivo, maximo, mudarQtd, remover, useCarrinho, usePronto } from "@/lib/store";
import { CampoCupom, FreteGratis, Linhas, useTotais } from "./Resumo";

export function ShoppingCart() {
  const pronto = usePronto();
  const { itens } = useCarrinho();
  const cupom = cupomAtivo.use();
  const t = useTotais();
  const problema = validarItens(itens.map(({ id, qtd }) => ({ id, qtd })));
  if (!pronto) return <div role="status" className="caixa py-12"><span className="sr-only">Carregando carrinho</span><div className="pulsa h-72 rounded-xl bg-n3" /></div>;
  if (!itens.length) return <Vazio titulo="Seu carrinho está vazio" texto="Escolha uma história no catálogo e ela aparece aqui."><Link href="/catalogo" className="btn">Explorar catálogo</Link></Vazio>;
  return (
    <div className="caixa grid grid-cols-[minmax(0,1fr)] items-start gap-8 py-10 lg:grid-cols-[1fr_24rem]">
      <ul className="divide-y divide-line border-y border-line">
        {itens.map(({ id, qtd, produto: p }) => (
          <li key={id} className="flex gap-4 py-5 sm:gap-6">
            <Link href={`/produto/${p.slug}`} tabIndex={-1} aria-hidden="true" className="w-20 shrink-0 sm:w-28"><Capa produto={p} className="w-full rounded-md" /></Link>
            <div className="relative flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-3 sm:gap-x-8">
              <div className="min-w-0 basis-full pr-10 sm:flex-1 sm:basis-52 sm:pr-0">
                <h2 className="font-semibold sm:text-lg"><Link href={`/produto/${p.slug}`} className="hover:underline">{p.nome}</Link></h2>
                <p className="mt-0.5 text-sm text-mute">{nomeDe(p.editora)}</p>
                <p className="mt-1 text-sm tabular-nums">{p.precoPromocional && <s className="mr-2 text-mute">{moeda(p.preco)}</s>}{moeda(precoFinal(p))} cada</p>
              </div>
              <Quantidade valor={qtd} max={maximo(id)} mudar={(n) => mudarQtd(id, n)} nome={p.nome} />
              <p className="ml-auto text-base font-bold tabular-nums sm:text-lg sm:w-28 sm:text-right">{moeda(precoFinal(p) * qtd)}</p>
              <button type="button" onClick={() => remover(id)} aria-label={`Remover ${p.nome}`} className="absolute -top-2 -right-2 grid size-11 sm:static sm:mr-0 shrink-0 place-items-center rounded-lg text-mute hover:bg-n4 hover:text-red-soft"><Trash2 size={20} aria-hidden /></button>
            </div>
          </li>
        ))}
      </ul>
      <aside aria-label="Resumo do pedido" className="painel p-6 lg:sticky lg:top-40">
        <h2 className="titulo mb-5 text-3xl">Resumo</h2><div className="mb-6 space-y-5"><FreteGratis t={t} /><CampoCupom t={t} /></div><Linhas t={t} cupom={cupom} />
        {problema ? <p role="alert" className="mt-6 rounded-lg border border-red bg-red/15 p-3 text-sm">{problema} Ajuste ou remova o item para continuar.</p> : <Link href="/checkout" className="btn mt-6 min-h-13 w-full text-base">Finalizar compra</Link>}
        <Link href="/catalogo" className="btn-linha mt-3 w-full">Continuar comprando</Link>
      </aside>
    </div>
  );
}
