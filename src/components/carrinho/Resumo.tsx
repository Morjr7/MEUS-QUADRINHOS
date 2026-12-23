"use client";
import { TicketPercent, Truck, X } from "lucide-react";
import { useId, useState } from "react";
import { moeda } from "@/lib/catalogo";
import { acharCupom, calcular, regras, type Totais } from "@/lib/comercial";
import { cupomAtivo, useCarrinho } from "@/lib/store";

export function useTotais(o: { envio?: string; pagamento?: string } = {}) {
  const { itens } = useCarrinho();
  const cupom = cupomAtivo.use();
  return calcular(itens, { ...o, cupom });
}

export function Linhas({ t, cupom }: { t: Totais; cupom?: string | null }) {
  const linha = (nome: string, v: React.ReactNode, cor = "") => <div className="flex justify-between gap-4"><dt>{nome}</dt><dd className={cor}>{v}</dd></div>;
  return (
    <dl className="space-y-3 text-sm tabular-nums">
      {linha("Subtotal", moeda(t.subtotal))}
      {t.ofertas > 0 && linha("Ofertas", `- ${moeda(t.ofertas)}`, "text-blue-soft")}
      {t.cupom > 0 && linha(`Cupom ${cupom ?? ""}`, `- ${moeda(t.cupom)}`, "text-blue-soft")}
      {t.pix > 0 && linha("Desconto no Pix", `- ${moeda(t.pix)}`, "text-blue-soft")}
      {linha("Frete", t.frete === null ? (t.freteGratis ? "Econômico grátis" : "Calculado na compra") : t.frete ? moeda(t.frete) : "Grátis", t.frete === null ? "text-mute" : "")}
      <div className="flex items-end justify-between gap-4 border-t border-line pt-3 font-bold"><dt>Total</dt><dd className="text-2xl">{moeda(t.total)}</dd></div>
    </dl>
  );
}

export function FreteGratis({ t }: { t: Totais }) {
  const pct = Math.min(100, ((regras.freteGratisAcima - t.faltaFreteGratis) / regras.freteGratisAcima) * 100);
  return (
    <div>
      <p className="flex items-center gap-2 text-sm"><Truck size={18} aria-hidden className="shrink-0 text-blue-soft" />
        {t.freteGratis ? <span><strong>Frete econômico grátis</strong> neste pedido</span> : <span>Faltam <strong>{moeda(t.faltaFreteGratis)}</strong> para o frete grátis</span>}</p>
      <div className="mt-2.5 h-2 -skew-x-12 bg-n6" aria-hidden="true"><div className={`h-full transition-[width] duration-500 ${t.freteGratis ? "bg-blue" : "bg-red"}`} style={{ width: `${t.freteGratis ? 100 : pct}%` }} /></div>
    </div>
  );
}

export function CampoCupom({ t }: { t: Totais }) {
  const cupom = cupomAtivo.use();
  const [erro, setErro] = useState("");
  const id = useId();
  const c = acharCupom(cupom);
  if (c) {
    const vale = t.subtotal - t.ofertas >= c.minimo;
    return (
      <div className="rounded-lg border border-blue bg-blue/15 p-3 text-sm">
        <div className="flex items-center gap-2"><TicketPercent size={18} aria-hidden className="text-blue-soft" /><strong className="flex-1">{c.codigo}</strong><button type="button" onClick={() => cupomAtivo.set(() => null)} aria-label="Remover cupom" className="-m-2 grid size-10 place-items-center hover:text-red-soft"><X size={17} aria-hidden /></button></div>
        <p className="mt-1 text-[#d0d0d0]">{vale ? c.descricao : `Este cupom vale para compras a partir de ${moeda(c.minimo)}.`}</p>
      </div>
    );
  }
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const achado = acharCupom(String(new FormData(e.currentTarget).get("cupom")));
      setErro(achado ? "" : "Cupom não encontrado. Confira se digitou certo.");
      if (achado) cupomAtivo.set(() => achado.codigo);
    }}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">Cupom de desconto</label>
      <div className="flex gap-2"><input id={id} name="cupom" autoComplete="off" autoCapitalize="characters" placeholder="Ex.: HEROI10" className="campo uppercase placeholder:normal-case" aria-invalid={!!erro} aria-describedby={`${id}-erro`} /><button className="btn-linha px-4">Aplicar</button></div>
      <p id={`${id}-erro`} role="status" className="mt-1.5 text-sm text-red-soft empty:hidden">{erro}</p>
    </form>
  );
}
