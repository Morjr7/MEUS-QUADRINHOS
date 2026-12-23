"use client";
import { ShoppingCart, Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { disponibilidade, moeda, precoFinal } from "@/lib/catalogo";
import { calcular, fretes as opcoesFrete, parcelas, regras } from "@/lib/comercial";
import { adicionar, maximo, useCarrinho } from "@/lib/store";
import type { Produto } from "@/lib/types";
import { cepValido, mascaraCep } from "@/lib/validar";
import { FavoriteButton } from "./Acoes";
import { AviseMe } from "./AviseMe";
import { Compartilhar } from "./Compartilhar";
import { BotaoComparar } from "./Comparador";
import { FormasPagamento } from "./FormasPagamento";
import { Disponibilidade, Preco } from "./ProductCard";
import { Quantidade } from "./Quantidade";

export function Compra({ produto: p }: { produto: Produto }) {
  const router = useRouter();
  const { itens } = useCarrinho();
  const [qtd, setQtd] = useState(1);
  const [cep, setCep] = useState("");
  const [fretes, setFretes] = useState(false);
  const [erro, setErro] = useState("");
  const d = disponibilidade(p);
  const fora = d === "esgotado";
  const botoes = useRef<HTMLDivElement>(null);
  const [barra, setBarra] = useState(false);
  useEffect(() => {
    if (!botoes.current) return;
    // Só depois que os botões passam para cima da tela, nunca antes de chegar neles.
    const o = new IntersectionObserver(([e]) => setBarra(!e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: "-70px 0px 0px 0px" });
    o.observe(botoes.current);
    return () => o.disconnect();
  }, []);
  const rotulo = d === "pre-venda" ? "Reservar" : "Adicionar ao carrinho";
  return (
    <div className="painel p-5 sm:p-6">
      <Preco produto={p} grande />
      <p className="mt-1 text-sm text-mute">{moeda(precoFinal(p) * (1 - regras.descontoPix))} no Pix{parcelas(precoFinal(p)) > 1 && `, ou ${parcelas(precoFinal(p))}x de ${moeda(precoFinal(p) / parcelas(precoFinal(p)))} sem juros`}</p>
      <Disponibilidade produto={p} className="mt-3 text-sm" />
      {d === "pre-venda" && <p className="mt-1 text-sm text-[#c4c4c4]">Título em pré-venda. A data de envio será informada pela loja.</p>}
      {!fora && <div className="mt-5 flex items-center gap-4"><span className="text-sm font-medium">Quantidade</span><Quantidade valor={qtd} max={maximo(p.id)} mudar={setQtd} nome={p.nome} /></div>}
      <div ref={botoes} className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <button type="button" disabled={fora} onClick={() => adicionar(p.id, qtd)} className="btn min-h-13 text-base"><ShoppingCart size={19} aria-hidden /> {fora ? "Esgotado" : rotulo}</button>
        {fora ? <FavoriteButton produto={p} texto className="min-h-13" /> : (
          <button type="button" className="btn-linha min-h-13 border-blue text-base" onClick={() => {
            // Se já está no carrinho, apenas segue para a compra.
            if (itens.some((i) => i.id === p.id) || adicionar(p.id, qtd)) router.push("/checkout");
          }}>Comprar agora</button>
        )}
      </div>
      {!fora && <FavoriteButton produto={p} texto className="mt-3 w-full" />}
      {fora && <AviseMe produto={p} />}
      <div className="mt-3 flex flex-wrap gap-x-6"><BotaoComparar produto={p} /><Compartilhar nome={p.nome} /></div>
      {!fora && <FormasPagamento preco={precoFinal(p)} />}
      <form className="mt-3 border-t border-line pt-5" onSubmit={(e) => {
        e.preventDefault();
        if (!cepValido(cep)) { setFretes(false); return setErro("Digite os 8 números do CEP."); }
        setErro("");
        setFretes(true);
      }}>
        <label htmlFor="cep-frete" className="mb-2 flex items-center gap-2 text-sm font-medium"><Truck size={18} aria-hidden className="text-blue-soft" /> Consultar entrega</label>
        <div className="flex gap-2"><input id="cep-frete" value={cep} onChange={(e) => setCep(mascaraCep(e.target.value))} inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" className="campo max-w-44" aria-invalid={!!erro} aria-describedby="frete-msg" /><button className="btn-linha">Calcular</button></div>
        <div id="frete-msg" role="status" className="text-sm">
          {erro && <p className="mt-2 text-red-soft">{erro}</p>}
          {fretes && <><ul className="mt-3 space-y-2">{opcoesFrete.map((x) => <li key={x.id} className="flex justify-between gap-4"><span>{x.nome} <span className="text-mute">· {x.prazo}</span></span><strong>{calcular([{ id: p.id, qtd }], { envio: x.id }).frete ? moeda(x.valor) : "Grátis"}</strong></li>)}</ul><p className="mt-2 text-xs text-mute">Valores de demonstração, iguais para todos os CEPs.</p></>}
        </div>
      </form>
      {barra && !fora && (
        <div role="region" aria-label="Compra rápida" className="aviso fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 [@media(width>=40rem)_and_(height<30rem)]:bottom-0 flex items-center gap-3 border-t border-blue bg-n1 px-4 py-2.5 lg:hidden">
          <div className="min-w-0 flex-1"><p className="truncate text-xs text-[#c4c4c4]">{p.nome}</p><p className="text-lg leading-tight font-bold tabular-nums">{moeda(precoFinal(p))}</p></div>
          <button type="button" onClick={() => adicionar(p.id, qtd)} aria-label={`${rotulo}: ${p.nome}`} className="btn shrink-0"><ShoppingCart size={18} aria-hidden /> {d === "pre-venda" ? "Reservar" : "Comprar"}</button>
        </div>
      )}
    </div>
  );
}
