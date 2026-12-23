import type { Metadata } from "next";
import { CardHeroi } from "@/components/inicio/Herois";
import { BannerPagina } from "@/components/ui/basicos";
import { herois } from "@/data/herois";

export const metadata: Metadata = {
  title: "Personagens da Marvel e da DC",
  description: "Homem-Aranha, Batman, Superman, X-Men e outros: conheça cada personagem e saiba por qual HQ começar.",
  alternates: { canonical: "/personagens" },
};

export default function Pagina() {
  return (
    <>
      <BannerPagina titulo="Personagens" sub="Escolha um nome e veja por qual história começar." lema={["Heróis, vilões", "e lendas!"]} />
      <div className="caixa space-y-14 py-12">
        {(["Marvel", "DC"] as const).map((u) => (
          <section key={u} aria-labelledby={`u-${u}`}>
            <h2 id={`u-${u}`} className="titulo mb-6 text-4xl sm:text-5xl">Universo {u}</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {herois.filter((h) => h.universo === u).map((h) => <li key={h.slug}><CardHeroi h={h} /></li>)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
