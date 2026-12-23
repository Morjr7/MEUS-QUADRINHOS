import { Barcode, ChevronDown, CreditCard, QrCode } from "lucide-react";
import { moeda } from "@/lib/catalogo";
import { parcelas, regras } from "@/lib/comercial";

export function FormasPagamento({ preco }: { preco: number }) {
  const max = parcelas(preco);
  const linha = "flex items-center gap-3 py-2.5";
  return (
    <details className="expande group mt-5 border-t border-line pt-2">
      <summary className="flex min-h-11 items-center gap-2 text-sm font-medium"><CreditCard size={18} aria-hidden className="text-blue-soft" /><span className="flex-1">Formas de pagamento</span><ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" /></summary>
      <div className="pb-2 text-sm tabular-nums">
        <p className={linha}><QrCode size={18} aria-hidden /><span className="flex-1">Pix, com {regras.descontoPix * 100}% de desconto</span><strong>{moeda(preco * (1 - regras.descontoPix))}</strong></p>
        <p className={`${linha} border-t border-line`}><Barcode size={18} aria-hidden /><span className="flex-1">Boleto</span><strong>{moeda(preco)}</strong></p>
        <div className="flex gap-3 border-t border-line py-2.5"><CreditCard size={18} aria-hidden className="mt-0.5 shrink-0" /><div className="flex-1"><p>Cartão de crédito, sem juros</p>
          <ul className="mt-1.5 grid gap-x-6 gap-y-1 text-[#c4c4c4] sm:grid-cols-2">{Array.from({ length: max }, (_, i) => i + 1).map((n) => <li key={n}>{n}x de {moeda(preco / n)}</li>)}</ul></div></div>
      </div>
    </details>
  );
}
