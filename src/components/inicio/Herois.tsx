import Link from "next/link";
import { tintas } from "@/components/arte/Capa";
import { Motivo } from "@/components/arte/Motivo";
import { CabecaSecao } from "@/components/ui/basicos";
import { herois, type Heroi } from "@/data/herois";

export function CardHeroi({ h, nivel: H = "h3" }: { h: Heroi; nivel?: "h2" | "h3" }) {
  const t = tintas[h.arte.tinta];
  return (
    <Link href={`/personagens/${h.slug}`} className="group relative flex aspect-3/4 flex-col justify-end overflow-hidden rounded-xl border border-[#3d3d3d] transition duration-200 hover:-translate-y-1 hover:border-blue-soft">
      <svg viewBox="0 100 300 350" preserveAspectRatio="xMidYMin slice" aria-hidden="true" className="absolute inset-0 size-full transition-transform duration-300 group-hover:scale-105">
        <rect width="300" height="450" fill={t.fundo} />
        <Motivo nome={h.arte.motivo} c={t} />
      </svg>
      <span className="relative bg-linear-to-t from-ink from-40% to-transparent px-3 pt-16 pb-3 sm:px-4 sm:pb-4">
        <H className="titulo text-2xl sm:text-3xl">{h.nome}</H>
        <span className="mt-1.5 block text-sm font-semibold text-[#d6d6d6] group-hover:text-white">{h.universo}</span>
      </span>
    </Link>
  );
}

/** Seção da página inicial. */
export function Herois() {
  return (
    <section className="border-y border-line bg-n1 py-14">
      <div className="caixa">
        <CabecaSecao titulo="Escolha seu herói" sub="Ou seu vilão. Cada página traz a história do personagem e por onde começar." href="/personagens" acao="Ver personagens" />
        <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-6">
          {herois.map((h) => <li key={h.slug} className="w-[42%] shrink-0 snap-start sm:w-auto"><CardHeroi h={h} /></li>)}
        </ul>
      </div>
    </section>
  );
}
