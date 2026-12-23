import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Capa, tintas } from "@/components/arte/Capa";
import { Motivo } from "@/components/arte/Motivo";
import { CardHeroi } from "@/components/inicio/Herois";
import { BotaoCarrinho } from "@/components/produto/Acoes";
import { ProductGrid } from "@/components/produto/ProductCard";
import { CabecaSecao, Migalhas } from "@/components/ui/basicos";
import { buscarHeroi, herois, hqsDoHeroi, leiturasIniciais } from "@/data/herois";
import { moeda, precoFinal } from "@/lib/catalogo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => herois.map((h) => ({ slug: h.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const h = buscarHeroi((await params).slug);
  return h ? { title: `${h.nome}: história e HQs para começar`, description: `${h.bio[0]} Veja por qual HQ começar.`.slice(0, 158), alternates: { canonical: `/personagens/${h.slug}` } } : {};
}

export default async function Pagina({ params }: P) {
  const h = buscarHeroi((await params).slug);
  if (!h) notFound();
  const t = tintas[h.arte.tinta];
  const inicio = leiturasIniciais(h).slice(0, 3);
  const todas = hqsDoHeroi(h).slice(0, 12);
  const i = herois.indexOf(h);
  const outros = [...herois.slice(i + 1), ...herois.slice(0, i)].slice(0, 6);
  const ficha = [["Universo", h.universo], ["Criação", h.criadores], ["Estreia", `${h.estreia}, ${h.ano}`]];
  return (
    <>
      <div className="relative isolate overflow-hidden border-b border-red bg-ink">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-y-0 right-0 w-full sm:w-3/5 sm:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]" style={{ background: t.fundo }}>
            <svg viewBox="0 120 300 330" preserveAspectRatio="xMidYMin meet" className="absolute inset-x-0 top-0 h-3/5 w-full overflow-visible sm:h-full">
              <Motivo nome={h.arte.motivo} c={t} />
            </svg>
          </div>
          <div className={`absolute inset-0 bg-linear-to-t from-ink from-40% to-transparent to-75% sm:bg-linear-to-r sm:from-35% sm:to-55%`} />
        </div>
        <div className="caixa flex min-h-[34rem] items-end pt-72 pb-10 sm:min-h-[30rem] sm:items-center sm:py-14">
          <div className="max-w-xl">
            <h1 className="titulo text-[clamp(3rem,7.5vw,6.5rem)]">{h.nome}</h1>
            <p className="mt-4 text-lg text-[#e0e0e0] sm:text-xl">{h.frase}.</p>
            {todas.length > 0 && <a href="#hqs" className="btn titulo mt-7 min-h-13 -skew-x-6 rounded-none px-8 text-2xl">Ver HQs</a>}
          </div>
        </div>
      </div>
      <Migalhas itens={[{ nome: "Início", href: "/" }, { nome: "Personagens", href: "/personagens" }, { nome: h.nome }]} />

      <div className="caixa grid grid-cols-[minmax(0,1fr)] gap-10 py-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <section>
          <h2 className="titulo text-4xl sm:text-5xl">Quem é</h2>
          <div className="mt-5 max-w-prose space-y-4 text-lg leading-relaxed text-[#dedede]">{h.bio.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
            {ficha.map(([k, v]) => <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 py-3"><dt className="text-mute">{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>
        {inicio.length > 0 && (
          <section>
            <h2 className="titulo text-4xl sm:text-5xl">Comece por aqui</h2>
            <ol className="mt-5 divide-y divide-line border-y border-line">
              {inicio.map((p, n) => (
                <li key={p.id} className="flex items-center gap-4 py-4">
                  {inicio.length > 1 && <span aria-hidden="true" className="titulo w-7 shrink-0 text-5xl text-red">{n + 1}</span>}
                  <Link href={`/produto/${p.slug}`} tabIndex={-1} aria-hidden="true" className="w-18 shrink-0"><Capa produto={p} className="w-full rounded-sm" sizes="72px" /></Link>
                  <div className="min-w-0 flex-1">
                    <h3 className="leading-snug font-semibold"><Link href={`/produto/${p.slug}`} className="hover:underline">{p.nome}</Link></h3>
                    <p className="mt-0.5 text-sm text-mute">{p.roteirista}, {p.ano}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2"><strong className="tabular-nums">{moeda(precoFinal(p))}</strong><BotaoCarrinho produto={p} /></div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {todas.length > 0 && (
        <section id="hqs" className="border-t border-line py-14">
          <div className="caixa">
            <CabecaSecao titulo={`HQs com ${h.nome}`} href={h.personagem ? `/catalogo?personagem=${h.personagem}` : `/catalogo?editora=${h.universo === "DC" ? "dc-comics" : "marvel"}`} acao={h.personagem ? "Ver no catálogo" : `Ver tudo da ${h.universo}`} />
            <ProductGrid produtos={todas} />
          </div>
        </section>
      )}
      <section className="border-t border-line bg-n1 py-14">
        <div className="caixa">
          <CabecaSecao titulo="Outros personagens" href="/personagens" acao="Ver todos" />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">{outros.map((o) => <li key={o.slug}><CardHeroi h={o} /></li>)}</ul>
        </div>
      </section>
    </>
  );
}
