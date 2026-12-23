import { ArrowRight, ChevronDown, TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BannerPagina } from "@/components/ui/basicos";
import { ajuda, type ItemAjuda } from "@/data/ajuda";
import { BuscaAjuda } from "../Busca";
import { icones } from "../icones";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(ajuda).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = ajuda[slug];
  return a ? { title: a.titulo, description: a.sub, alternates: { canonical: `/ajuda/${slug}` } } : {};
}

function Resposta({ i }: { i: ItemAjuda }) {
  return (
    <div className="space-y-3 leading-relaxed text-[#d0d0d0]">
      {i.r.map((t) => <p key={t}>{t}</p>)}
      {i.passos && <ol className="space-y-2.5">{i.passos.map((t, n) => <li key={t} className="flex items-start gap-3"><span aria-hidden="true" className="titulo grid size-7 shrink-0 -skew-x-6 place-items-center bg-blue text-lg text-white">{n + 1}</span>{t}</li>)}</ol>}
      {i.link && <p><Link href={i.link.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-soft hover:text-white">{i.link.nome} <ArrowRight size={16} aria-hidden /></Link></p>}
    </div>
  );
}

export default async function Pagina({ params }: P) {
  const { slug } = await params;
  const a = ajuda[slug];
  if (!a) notFound();
  const faq = slug === "perguntas-frequentes";
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.itens.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: [...i.r, ...(i.passos ?? [])].join(" ") } })) };
  return (
    <>
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />}
      <BannerPagina titulo={a.titulo} sub={a.sub} />
      <div className="caixa grid grid-cols-[minmax(0,1fr)] gap-10 py-12 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <nav aria-label="Ajuda" className="max-lg:order-2 max-lg:border-t max-lg:border-line max-lg:pt-8 lg:sticky lg:top-40 lg:self-start">
          <ul>{Object.entries(ajuda).map(([s, x]) => { const I = icones[x.icone]; return <li key={s}><Link href={`/ajuda/${s}`} aria-current={s === slug ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold ${s === slug ? "bg-red" : "text-[#c4c4c4] hover:bg-n4 hover:text-white"}`}><I size={18} aria-hidden /> {x.titulo}</Link></li>; })}</ul>
        </nav>
        <div className="min-w-0 max-w-3xl">
          <BuscaAjuda />
          {a.provisorio && <p className="mb-8 flex items-start gap-3 rounded-lg border border-blue bg-blue/15 p-4 text-sm"><TriangleAlert size={19} aria-hidden className="mt-0.5 shrink-0 text-blue-soft" /> Texto provisório. Precisa ser revisado por um profissional antes da abertura da loja.</p>}
          {faq ? (
            <div className="divide-y divide-line border-y border-line">{a.itens.map((i, n) => (
              <details key={i.q} id={`item-${n + 1}`} open={n === 0} className="expande group scroll-mt-44">
                <summary className="flex min-h-14 items-center justify-between gap-4 py-3 text-lg font-semibold hover:text-blue-soft"><h2>{i.q}</h2><ChevronDown size={20} aria-hidden className="shrink-0 transition-transform group-open:rotate-180" /></summary>
                <div className="pb-5"><Resposta i={i} /></div>
              </details>))}</div>
          ) : (
            <div className="space-y-9">{a.itens.map((i, n) => <section key={i.q} id={`item-${n + 1}`} className="scroll-mt-44"><h2 className="titulo mb-3 text-3xl">{i.q}</h2><Resposta i={i} /></section>)}</div>
          )}
          <div className="painel mt-12 flex flex-wrap items-center justify-between gap-4 p-5"><p><strong className="block">Não achou a resposta?</strong><span className="text-sm text-[#c4c4c4]">Escreva para a loja e conte o que aconteceu.</span></p><Link href="/contato" className="btn">Falar com a loja</Link></div>
        </div>
      </div>
    </>
  );
}
