"use client";
import { ShoppingCart, Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { disponibilidade, moeda, precoFinal } from "@/lib/catalogo";
import { calcular, fretes as opcoesFrete, parcelas, regras } from "@/lib/comercial";
import { adicionar, maximo, useCarrinho } from "@/lib/store";
import type { Produto } from "@/lib/types";
import { cepValido, mascaraCep } from "@/lib/validar";
import { FavoriteButton } from "./Acoes";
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
  return (
    <div className="painel p-5 sm:p-6">
      <Preco produto={p} grande />
      <p className="mt-1 text-sm text-mute">{moeda(precoFinal(p) * (1 - regras.descontoPix))} no Pix{parcelas(precoFinal(p)) > 1 && `, ou ${parcelas(precoFinal(p))}x de ${moeda(precoFinal(p) / parcelas(precoFinal(p)))} sem juros`}</p>
      <Disponibilidade produto={p} className="mt-3 text-sm" />
      {d === "pre-venda" && <p className="mt-1 text-sm text-[#c4c4c4]">Título em pré-venda. A data de envio será informada pela loja.</p>}
      {!fora && <div className="mt-5 flex items-center gap-4"><span className="text-sm font-medium">Quantidade</span><Quantidade valor={qtd} max={maximo(p.id)} mudar={setQtd} nome={p.nome} /></div>}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button type="button" disabled={fora} onClick={() => adicionar(p.id, qtd)} className="btn min-h-13 text-base"><ShoppingCart size={19} aria-hidden /> {fora ? "Esgotado" : "Adicionar ao carrinho"}</button>
        {fora ? <FavoriteButton produto={p} texto className="min-h-13" /> : (
          <button type="button" className="btn-linha min-h-13 border-blue text-base" onClick={() => {
            // Se já está no carrinho, apenas segue para a compra.
            if (itens.some((i) => i.id === p.id) || adicionar(p.id, qtd)) router.push("/checkout");
          }}>Comprar agora</button>
        )}
      </div>
      {!fora && <FavoriteButton produto={p} texto className="mt-3 w-full" />}
      <form className="mt-6 border-t border-line pt-5" onSubmit={(e) => {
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
    </div>
  );
}
