import type { Metadata } from "next";
import Link from "next/link";
import { BannerPagina } from "@/components/ui/basicos";
import { ajuda } from "@/data/ajuda";
import { BuscaAjuda } from "./Busca";
import { icones } from "./icones";
export const metadata: Metadata = { title: "Central de ajuda", description: "Como comprar, pagar, receber e trocar na Meus Quadrinhos.", alternates: { canonical: "/ajuda" } };
export default function Pagina() {
  return <><BannerPagina titulo="Central de ajuda" sub="Compra, pagamento, entrega e tudo o que vem depois." /><div className="caixa py-12"><BuscaAjuda />
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(ajuda).map(([s, a]) => { const I = icones[a.icone]; return (
      <li key={s}><Link href={`/ajuda/${s}`} className="painel flex h-full items-start gap-4 p-5 transition-colors hover:border-blue-soft"><I size={26} aria-hidden className="mt-0.5 shrink-0 text-red" /><span><span className="titulo block text-3xl">{a.titulo}</span><span className="mt-2 block text-sm text-[#c4c4c4]">{a.sub}</span></span></Link></li>); })}</ul></div></>;
}
