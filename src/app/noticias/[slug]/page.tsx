import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardNoticia, ImagemNoticia } from "@/components/noticias/CardNoticia";
import { Prateleira } from "@/components/produto/Prateleira";
import { CabecaSecao, Migalhas } from "@/components/ui/basicos";
import { dataPt, noticias } from "@/data/noticias";
import { pesquisar } from "@/lib/catalogo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => noticias.map((n) => ({ slug: n.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  return n ? { title: n.titulo, description: n.resumo, openGraph: { type: "article" } } : {};
}
export default async function Pagina({ params }: P) {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  if (!n) notFound();
  const outras = noticias.filter((x) => x.slug !== slug).sort((a, b) => Number(b.categoria === n.categoria) - Number(a.categoria === n.categoria)).slice(0, 3);
  return (
    <>
      <Migalhas itens={[{ nome: "Início", href: "/" }, { nome: "Notícias", href: "/noticias" }, { nome: n.titulo }]} />
      <article className="caixa max-w-4xl! py-8">
        <p className="font-semibold text-blue-soft">{n.categoria}</p><h1 className="titulo mt-3 text-5xl sm:text-7xl">{n.titulo}</h1><p className="mt-4 text-xl text-[#d0d0d0]">{n.resumo}</p>
        <p className="mt-4 text-sm text-mute">{n.autor}, <time dateTime={n.data}>{dataPt(n.data)}</time> · Conteúdo de demonstração</p>
        <ImagemNoticia n={n} className="mt-8 aspect-video rounded-xl" />
        <div className="mx-auto mt-9 max-w-2xl space-y-5 text-lg leading-relaxed text-[#e4e4e4]">{n.conteudo.map((p) => <p key={p}>{p}</p>)}</div>
      </article>
      <section className="caixa py-10"><CabecaSecao titulo="Para ler agora" /><Prateleira produtos={pesquisar(n.busca).slice(0, 8)} rotulo="HQs citadas" /></section>
      <section className="border-t border-line bg-n1 py-14"><div className="caixa"><CabecaSecao titulo="Continue lendo" href="/noticias" acao="Ver todas" /><ul className="grid gap-5 md:grid-cols-3">{outras.map((o) => <li key={o.slug}><CardNoticia n={o} /></li>)}</ul></div></section>
    </>
  );
}
