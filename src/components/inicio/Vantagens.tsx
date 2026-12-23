import { CreditCard, QrCode, TicketPercent, Truck } from "lucide-react";
import { moeda } from "@/lib/catalogo";
import { regras } from "@/lib/comercial";

const itens = [
  { icone: Truck, titulo: "Frete grátis", texto: `Econômico, acima de ${moeda(regras.freteGratisAcima)}` },
  { icone: QrCode, titulo: `${regras.descontoPix * 100}% no Pix`, texto: "Desconto direto no total" },
  { icone: CreditCard, titulo: `Até ${regras.maxParcelas}x sem juros`, texto: `Parcelas a partir de ${moeda(regras.parcelaMinima)}` },
  { icone: TicketPercent, titulo: "Cupom HEROI10", texto: "10% de desconto nos produtos" },
];

export function Vantagens() {
  return (
    <section aria-label="Vantagens da loja" className="border-b border-line bg-n1">
      <ul className="caixa grid grid-cols-2 gap-x-4 gap-y-5 py-6 lg:grid-cols-4">
        {itens.map(({ icone: I, titulo, texto }) => (
          <li key={titulo} className="flex items-center gap-3 sm:gap-4">
            <span className="grid size-11 shrink-0 -skew-x-6 place-items-center bg-blue sm:size-12"><I size={23} aria-hidden /></span>
            <span><strong className="titulo block text-xl sm:text-2xl">{titulo}</strong><span className="mt-0.5 block text-xs text-[#c4c4c4] sm:text-sm">{texto}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
