import Link from "next/link";
import { Capa } from "@/components/arte/Capa";
import { raios } from "@/components/arte/tracos";
import { BotaoCarrinho, FavoriteButton } from "@/components/produto/Acoes";
import { Preco } from "@/components/produto/ProductCard";
import { Estrelas } from "@/components/ui/basicos";
import type { Produto } from "@/lib/types";

/** Uma HQ em página inteira, como um quadro de abertura. */
export function Destaque({ produto: p }: { produto: Produto }) {
  return (
    <section aria-labelledby="destaque" className="relative isolate overflow-hidden border-y border-red bg-ink">
      <svg viewBox="0 0 1600 640" preserveAspectRatio="xMinYMid slice" aria-hidden="true" className="absolute inset-0 -z-10 size-full">
        <path d="M0 0H760L560 640H0Z" fill="#0476bc" /><path d={raios(360, 320, 900, 36, 0.45, 170)} fill="#000" opacity=".55" clipPath="polygon(0 0, 760px 0, 560px 640px, 0 640px)" />
        <path d="M0 0H300L100 640H0Z" fill="url(#pt-preto)" opacity=".5" /><path d="M760 0H1600V640H560Z" fill="#080808" /><path d="M760 0H776L576 640H560Z" fill="#fff" />
      </svg>
      <div className="caixa grid grid-cols-[minmax(0,1fr)] items-center gap-10 py-14 lg:grid-cols-[5fr_7fr] lg:py-20">
        <Link href={`/produto/${p.slug}`} tabIndex={-1} aria-hidden="true" className="mx-auto block w-56 -rotate-4 border-4 border-white shadow-2xl shadow-black transition-transform duration-300 hover:rotate-0 sm:w-72 xl:w-80"><Capa produto={p} sizes="320px" /></Link>
        <div className="rounded-xl bg-ink/85 p-5 sm:p-8 lg:bg-transparent lg:p-0 lg:pl-32">
          <h2 id="destaque" className="titulo text-5xl sm:text-6xl xl:text-7xl"><Link href={`/produto/${p.slug}`} className="hover:text-blue-soft">{p.nome}</Link></h2>
          <p className="mt-3 text-[#d0d0d0]">{p.roteirista === p.ilustrador ? p.roteirista : `${p.roteirista} e ${p.ilustrador}`}</p>
          <Estrelas nota={p.nota} total={p.avaliacoes || undefined} className="mt-3" />
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#e4e4e4]">{p.descricao}</p>
          <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-5"><Preco produto={p} grande /><div className="flex gap-3"><BotaoCarrinho produto={p} className="min-h-13 px-8 text-base" /><FavoriteButton produto={p} className="size-13" /></div></div>
        </div>
      </div>
    </section>
  );
}
