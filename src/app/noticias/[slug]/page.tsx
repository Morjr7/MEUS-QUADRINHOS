import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardNoticia, ImagemNoticia } from "@/components/noticias/CardNoticia";
import { Compartilhar } from "@/components/noticias/Compartilhar";
import { Prateleira } from "@/components/produto/Prateleira";
import { CabecaSecao, Migalhas } from "@/components/ui/basicos";
import { dataPt, leitura, noticias } from "@/data/noticias";
import { pesquisar } from "@/lib/catalogo";
import { site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => noticias.map((n) => ({ slug: n.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  return n ? { title: n.titulo, description: n.resumo, alternates: { canonical: `/noticias/${n.slug}` }, openGraph: { type: "article", title: n.titulo, description: n.resumo, publishedTime: n.data, siteName: site.name, locale: "pt_BR", images: ["/opengraph-image.png"] } } : {};
}
export default async function Pagina({ params }: P) {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  if (!n) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: n.titulo, description: n.resumo, datePublished: n.data, author: { "@type": "Organization", name: n.autor }, publisher: { "@type": "Organization", name: site.name } };
  const outras = noticias.filter((x) => x.slug !== slug).sort((a, b) => Number(b.categoria === n.categoria) - Number(a.categoria === n.categoria)).slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Migalhas itens={[{ nome: "Início", href: "/" }, { nome: "Notícias", href: "/noticias" }, { nome: n.titulo }]} />
      <article className="caixa max-w-4xl! py-8">
        <p className="font-semibold text-blue-soft">{n.categoria}</p><h1 className="titulo mt-3 text-5xl sm:text-7xl">{n.titulo}</h1><p className="mt-4 text-xl text-[#d0d0d0]">{n.resumo}</p>
        <p className="mt-4 text-sm text-mute">{n.autor}, <time dateTime={n.data}>{dataPt(n.data)}</time> · {leitura(n)} min de leitura · Conteúdo de demonstração</p>
        <Compartilhar titulo={n.titulo} url={`${site.url}/noticias/${n.slug}`} />
        <ImagemNoticia n={n} className="mt-8 aspect-video rounded-xl" />
        <div className="mx-auto mt-9 max-w-2xl space-y-5 text-lg leading-relaxed text-[#e4e4e4]">{n.conteudo.map((p) => p.startsWith("## ") ? <h2 key={p} className="titulo pt-4 text-4xl text-white">{p.slice(3)}</h2>
          : p.startsWith("> ") ? <p key={p} className="titulo border-y-2 border-red py-6 text-3xl text-balance text-white sm:text-4xl">{p.slice(2)}</p>
          : <p key={p}>{p}</p>)}</div>
      </article>
      <section className="caixa py-10"><CabecaSecao titulo="Para ler agora" /><Prateleira produtos={pesquisar(n.busca).slice(0, 8)} rotulo="HQs citadas" /></section>
      <section className="border-t border-line bg-n1 py-14"><div className="caixa"><CabecaSecao titulo="Continue lendo" href="/noticias" acao="Ver todas" /><ul className="grid gap-5 md:grid-cols-3">{outras.map((o) => <li key={o.slug}><CardNoticia n={o} /></li>)}</ul></div></section>
    </>
  );
}
