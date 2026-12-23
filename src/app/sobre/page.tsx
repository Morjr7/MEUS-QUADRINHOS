import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CenaHeroi } from "@/components/arte/Cenas";
import { BannerPagina } from "@/components/ui/basicos";
import { produtos } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Sobre nós", description: "Conheça a Meus Quadrinhos, loja dedicada a HQs, mangás e graphic novels.", alternates: { canonical: "/sobre" } };
const ideias = [
  ["Um assunto só", "Aqui não tem eletrônico nem brinquedo no meio do caminho. Tem quadrinho, em todas as formas."],
  ["Achar sem sofrer", "Filtros por personagem, editora, formato e preço, comparação lado a lado e busca que não liga para acento."],
  ["Porta aberta para novatos", "Guias de leitura e primeiros volumes para quem nunca soube por qual edição começar."],
];
export default function Pagina() {
  return (
    <><BannerPagina titulo="Sobre nós" sub="Uma loja de quadrinhos feita com a cara dos quadrinhos." />
      <div className="caixa grid items-center gap-10 py-14 lg:grid-cols-2">
        <div><Image src="/brand/logo.webp" alt="Meus Quadrinhos" width={1080} height={354} sizes="380px" className="h-auto w-full max-w-sm" />
          <div className="mt-8 max-w-prose space-y-4 text-lg leading-relaxed text-[#dedede]"><p>A Meus Quadrinhos é uma loja dedicada a um assunto só: histórias em quadrinhos. Super-heróis, mangás, graphic novels, terror, autores independentes.</p><p>O catálogo foi pensado para dois tipos de leitor. Quem já sabe o que quer encontra por editora, personagem ou formato. Quem está chegando agora encontra um bom primeiro volume.</p><p>Hoje são {produtos.length} títulos no catálogo, com espaço reservado para autores independentes.</p></div>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/catalogo" className="btn">Explorar catálogo</Link><Link href="/contato" className="btn-linha">Falar com a loja</Link></div></div>
        <div className="grid gap-3"><div className="relative aspect-video overflow-hidden border-4 border-white"><CenaHeroi cena="superman" /></div><div className="grid grid-cols-2 gap-3"><div className="relative aspect-4/3 overflow-hidden border-4 border-white"><CenaHeroi cena="aranha" /></div><div className="relative aspect-4/3 overflow-hidden border-4 border-white"><CenaHeroi cena="batman" /></div></div></div>
      </div>
      <section className="border-t border-line bg-n1 py-14"><div className="caixa"><h2 className="titulo mb-8 text-4xl sm:text-5xl">No que a gente acredita</h2><ul className="grid gap-8 md:grid-cols-3">{ideias.map(([t, x]) => <li key={t} className="border-t-3 border-red pt-5"><h3 className="titulo text-3xl">{t}</h3><p className="mt-3 leading-relaxed text-[#d0d0d0]">{x}</p></li>)}</ul></div></section></>
  );
}
