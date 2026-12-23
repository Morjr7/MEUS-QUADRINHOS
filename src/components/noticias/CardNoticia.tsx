import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { tintas } from "@/components/arte/Capa";
import { Motivo } from "@/components/arte/Motivo";
import { dataPt, leitura, type Noticia } from "@/data/noticias";

export function ImagemNoticia({ n, className = "" }: { n: Noticia; className?: string }) {
  const t = tintas[n.arte.tinta];
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`block w-full ${className}`}>
      <rect width="640" height="360" fill={t.fundo} /><path d="M0 0H360L160 360H0Z" fill={`url(#pt-${t.ponto})`} opacity=".45" /><path d="M640 0V360H500L600 0Z" fill={t.forma} />
      <g transform="translate(140 -165) scale(1.25)"><Motivo nome={n.arte.motivo} c={t} /></g>
    </svg>
  );
}
export function CardNoticia({ n, destaque }: { n: Noticia; destaque?: boolean }) {
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#3d3d3d] bg-n2 transition-colors hover:border-blue-soft ${destaque ? "lg:flex-row" : ""}`}>
      <div className={`shrink-0 overflow-hidden ${destaque ? "lg:w-3/5" : ""}`}><ImagemNoticia n={n} className={`aspect-video transition-transform duration-300 group-hover:scale-103 ${destaque ? "lg:h-full" : ""}`} /></div>
      <div className={`flex flex-1 flex-col p-5 ${destaque ? "justify-center lg:p-10" : ""}`}>
        <p className="text-sm text-mute"><span className="font-semibold text-blue-soft">{n.categoria}</span> · <time dateTime={n.data}>{dataPt(n.data)}</time> · {leitura(n)} min de leitura</p>
        <h3 className={`titulo mt-3 ${destaque ? "text-4xl lg:text-5xl" : "text-3xl"}`}>{n.titulo}</h3>
        <p className="mt-3 mb-5 text-sm leading-relaxed text-[#c4c4c4]">{n.resumo}</p>
        <Link href={`/noticias/${n.slug}`} aria-label={`Ler matéria: ${n.titulo}`} className={`flex min-h-11 items-center gap-2 text-sm font-semibold after:absolute after:inset-0 ${destaque ? "" : "mt-auto"}`}>Ler matéria <ArrowRight size={17} aria-hidden className="text-red transition-transform group-hover:translate-x-1" /></Link>
      </div>
    </article>
  );
}
