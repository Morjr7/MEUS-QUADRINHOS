import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avaliacoes } from "@/components/produto/Avaliacoes";
import { Compra } from "@/components/produto/Compra";
import { Prateleira } from "@/components/produto/Prateleira";
import { CompreJunto } from "@/components/produto/CompreJunto";
import { MarcarVisto, VistosRecentemente } from "@/components/produto/Vistos";
import { Etiqueta } from "@/components/produto/ProductCard";
import { ProductGallery } from "@/components/produto/ProductGallery";
import { CabecaSecao, Estrelas, Migalhas } from "@/components/ui/basicos";
import { nomeDe } from "@/data/taxonomia";
import { buscarPorSlug, disponibilidade, precoFinal, produtos, relacionados } from "@/lib/catalogo";
import { site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => produtos.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = buscarPorSlug((await params).slug);
  return p ? { title: `${p.nome}, de ${p.roteirista}`, description: p.descricao.slice(0, 155), alternates: { canonical: `/produto/${p.slug}` } } : {};
}

export default async function Pagina({ params }: P) {
  const p = buscarPorSlug((await params).slug);
  if (!p) notFound();
  const pendente = "A confirmar com a editora";
  const ficha: [string, string][] = [
    ["Editora", nomeDe(p.editora)], ["Roteiro", p.roteirista], ["Arte", p.ilustrador], ["Categorias", p.categorias.map(nomeDe).join(", ")],
    ["Formato", nomeDe(p.formato)], ["Páginas", p.paginas?.toString() ?? pendente], ["Idioma", "Português"], ["Publicação original", String(p.ano)],
    ["ISBN", p.isbn ?? pendente], ["Classificação indicativa", p.classificacao ?? pendente], ["Disponibilidade", nomeDe(disponibilidade(p))],
  ];
  // Preço e nota só entram nos dados estruturados quando forem reais (site.demo = false).
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: p.nome, description: p.descricao, category: nomeDe(p.categorias[0]), brand: { "@type": "Brand", name: nomeDe(p.editora) },
    ...(!site.demo && {
      offers: { "@type": "Offer", price: precoFinal(p), priceCurrency: "BRL", url: `${site.url}/produto/${p.slug}`, availability: `https://schema.org/${p.preVenda ? "PreOrder" : p.estoque ? "InStock" : "OutOfStock"}` },
      ...(p.avaliacoes && { aggregateRating: { "@type": "AggregateRating", ratingValue: p.nota, reviewCount: p.avaliacoes } }),
    }),
  };
  const junto = p.preVenda || !p.estoque ? [] : relacionados(p, 12).filter((o) => o.estoque > 0 && !o.preVenda).slice(0, 2);
  return (
    <>
      <MarcarVisto id={p.id} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Migalhas itens={[{ nome: "Início", href: "/" }, { nome: "Catálogo", href: "/catalogo" }, { nome: nomeDe(p.editora), href: `/catalogo?editora=${p.editora}` }, { nome: p.nome }]} />
      <div className="caixa grid gap-10 py-8 lg:grid-cols-2 xl:gap-16">
        <div className="lg:sticky lg:top-40 lg:self-start"><ProductGallery key={p.id} produto={p} /></div>
        <div>
          <Etiqueta produto={p} />
          <h1 className="titulo mt-4 text-5xl sm:text-6xl">{p.nome}</h1>
          <p className="mt-3 text-[#d0d0d0]">{p.roteirista === p.ilustrador ? `Por ${p.roteirista}` : `Roteiro de ${p.roteirista}, arte de ${p.ilustrador}`}</p>
          <Estrelas nota={p.nota} total={p.avaliacoes || undefined} className="mt-3 text-sm" />
          {p.ficticio && <p className="mt-4 border-l-3 border-blue bg-blue/15 px-4 py-2 text-sm">Obra fictícia, criada para demonstrar a loja.</p>}
          <div className="mt-6"><Compra key={p.id} produto={p} /></div>
          <section className="mt-10"><h2 className="titulo text-4xl">Sobre esta história</h2><p className="mt-4 max-w-prose text-lg leading-relaxed text-[#dedede]">{p.descricao}</p>
            {p.personagens.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{p.personagens.map((x) => <li key={x}><Link href={`/catalogo?personagem=${x}`} className="flex min-h-10 items-center rounded-md border border-blue bg-blue/15 px-3 text-sm hover:bg-blue/40">{nomeDe(x)}</Link></li>)}</ul>}
          </section>
          <section className="mt-10"><h2 className="titulo mb-4 text-4xl">Ficha técnica</h2>
            <dl className="divide-y divide-line border-y border-line text-sm">{ficha.map(([k, v]) => <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 py-3 sm:grid-cols-[14rem_1fr]"><dt className="text-mute">{k}</dt><dd className={v === pendente ? "text-mute" : ""}>{v}</dd></div>)}</dl>
          </section>
        </div>
      </div>
      {junto.length > 1 && <CompreJunto key={p.id} produtos={[p, ...junto]} />}
      <div className="caixa border-t border-line py-12"><Avaliacoes key={p.id} produto={p} /></div>
      <section className="border-t border-line bg-n1 py-14"><div className="caixa"><CabecaSecao titulo="Você também pode gostar" href="/catalogo" acao="Ver catálogo" /><Prateleira produtos={relacionados(p, 8)} rotulo="Produtos relacionados" /></div></section>
      <VistosRecentemente menos={p.id} />
    </>
  );
}
