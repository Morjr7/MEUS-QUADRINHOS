import type { Metadata } from "next";
import Link from "next/link";
import { FormContato } from "@/components/ui/FormContato";
import { BannerPagina } from "@/components/ui/basicos";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Contato", description: "Fale com a Meus Quadrinhos sobre produtos, pedidos, trocas e entregas." };
export default function Pagina() {
  return <><BannerPagina titulo="Contato" sub="Dúvida sobre uma edição, um pedido ou por onde começar? Escreva para a gente." />
    <div className="caixa grid grid-cols-[minmax(0,1fr)] gap-10 py-12 lg:grid-cols-[1fr_24rem]"><FormContato />
      <div><h2 className="titulo text-3xl">Talvez já esteja respondido</h2><ul className="mt-4 divide-y divide-line border-y border-line">{[["perguntas-frequentes", "Perguntas frequentes"], ["como-comprar", "Como comprar"], ["pagamento", "Pagamento"], ["entrega", "Entrega"], ["trocas-e-devolucoes", "Trocas e devoluções"]].map(([s, n]) => <li key={s}><Link href={`/ajuda/${s}`} className="flex min-h-12 items-center hover:text-blue-soft hover:underline">{n}</Link></li>)}<li><Link href="/rastrear" className="flex min-h-12 items-center hover:text-blue-soft hover:underline">Rastrear pedido</Link></li></ul>
        {(site.email || site.whatsapp) && <div className="mt-8 space-y-2"><h2 className="titulo text-3xl">Canais</h2>{site.email && <p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>}{site.whatsapp && <p><a className="link" href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a></p>}</div>}</div></div></>;
}
