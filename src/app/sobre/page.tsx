import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CenaHeroi } from "@/components/arte/Cenas";
import { BannerPagina } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Sobre nós", description: "Conheça a Meus Quadrinhos, loja dedicada a HQs, mangás e graphic novels." };
export default function Pagina() {
  return <><BannerPagina titulo="Sobre nós" />
    <div className="caixa grid items-center gap-10 py-14 lg:grid-cols-2"><div><Image src="/brand/logo.webp" alt="Meus Quadrinhos" width={1080} height={354} sizes="380px" className="h-auto w-full max-w-sm" />
      <div className="mt-8 max-w-prose space-y-4 text-lg leading-relaxed text-[#dedede]"><p>A Meus Quadrinhos é uma loja dedicada a um assunto só: histórias em quadrinhos. Super-heróis, mangás, graphic novels, terror, autores independentes.</p><p>O catálogo foi pensado para dois tipos de leitor. Quem já sabe o que quer encontra por editora, personagem ou formato. Quem está chegando agora encontra um bom primeiro volume.</p></div>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/catalogo" className="btn">Explorar catálogo</Link><Link href="/contato" className="btn-linha">Falar com a loja</Link></div></div>
      <div className="relative aspect-4/3 overflow-hidden rounded-xl border-4 border-white"><CenaHeroi cena="sentinela" /></div></div></>;
}
