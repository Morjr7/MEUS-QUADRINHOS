import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BannerPagina } from "@/components/ui/basicos";
import { ajuda } from "@/data/ajuda";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(ajuda).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const a = ajuda[(await params).slug]; return a ? { title: a.titulo, description: a.sub } : {}; }
export default async function Pagina({ params }: P) {
  const { slug } = await params; const a = ajuda[slug]; if (!a) notFound();
  return <><BannerPagina titulo={a.titulo} sub={a.sub} /><div className="caixa grid gap-10 py-12 lg:grid-cols-[16rem_1fr]">
    <nav aria-label="Ajuda"><ul>{Object.entries(ajuda).map(([s, x]) => <li key={s}><Link href={`/ajuda/${s}`} aria-current={s === slug ? "page" : undefined} className={`flex min-h-11 items-center border-l-3 px-4 text-sm font-semibold ${s === slug ? "border-red" : "border-line text-mute hover:text-white"}`}>{x.titulo}</Link></li>)}</ul></nav>
    <div className="max-w-3xl space-y-8">{a.itens.map(([q, r]) => <section key={q}><h2 className="text-xl font-bold">{q}</h2><p className="mt-2 leading-relaxed text-[#d0d0d0]">{r}</p></section>)}</div></div></>;
}
