"use client";
import { moeda } from "@/lib/catalogo";
import { useCarrinho } from "@/lib/store";

export function Resumo({ frete }: { frete?: number }) {
  const { subtotal, descontos, total } = useCarrinho();
  const linha = "flex justify-between gap-4";
  return (
    <dl className="space-y-3 text-sm tabular-nums">
      <div className={linha}><dt>Subtotal</dt><dd>{moeda(subtotal)}</dd></div>
      <div className={linha}><dt>Descontos</dt><dd className={descontos ? "text-blue-soft" : ""}>{descontos ? `- ${moeda(descontos)}` : moeda(0)}</dd></div>
      <div className={linha}><dt>Frete</dt><dd className={frete === undefined ? "text-mute" : ""}>{frete === undefined ? "Calculado na compra" : moeda(frete)}</dd></div>
      <div className={`${linha} items-end border-t border-line pt-3 font-bold`}><dt>Total</dt><dd className="text-2xl">{moeda(total + (frete ?? 0))}</dd></div>
    </dl>
  );
}
