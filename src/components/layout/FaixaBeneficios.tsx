import { QrCode, TicketPercent, Truck } from "lucide-react";
import Link from "next/link";
import { cupons, regras } from "@/lib/comercial";

/** Fica acima do cabeçalho fixo e some naturalmente ao rolar. */
export function FaixaBeneficios() {
  const cupom = cupons[0];
  return (
    <section aria-label="Benefícios" className="border-b border-line bg-blue text-white">
      <ul className="caixa flex min-h-9 items-center justify-center gap-x-10 text-[13px] font-medium">
        <li className="flex items-center gap-2"><Truck size={16} aria-hidden /> Frete econômico grátis acima de R$ {regras.freteGratisAcima}</li>
        <li className="hidden items-center gap-2 md:flex"><QrCode size={16} aria-hidden /> {regras.descontoPix * 100}% de desconto no Pix</li>
        <li className="hidden lg:block"><Link href="/carrinho" className="flex items-center gap-2 hover:underline"><TicketPercent size={16} aria-hidden /> Cupom {cupom.codigo}: {cupom.valor * 100}% nos produtos</Link></li>
      </ul>
    </section>
  );
}
