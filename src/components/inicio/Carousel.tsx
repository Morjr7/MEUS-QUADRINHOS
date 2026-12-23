"use client";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Capa } from "@/components/arte/Capa";
import { CenaHeroi, type Cena } from "@/components/arte/Cenas";
import type { Produto } from "@/lib/types";

export interface Banner { titulo: string; destaque: string; texto: string; botao: string; href: string; cena: Cena; capas?: Produto[] }

export function HeroBanner({ b, principal, visivel }: { b: Banner; principal: boolean; visivel: boolean }) {
  const T = principal ? "h1" : "h2";
  return (
    <div className="relative isolate flex h-full min-h-[31rem] items-end overflow-hidden sm:items-center lg:min-h-[34rem]">
      <div className={`absolute inset-x-0 top-0 -z-10 h-[58%] sm:left-[24%] sm:h-full lg:left-0 transition-transform duration-[1200ms] ease-out ${visivel ? "" : "scale-105"}`}><CenaHeroi cena={b.cena} /></div>
      {b.capas && (
        <div aria-hidden="true" className="absolute top-8 right-[8%] -z-10 flex sm:top-1/2 sm:right-[4%] sm:-translate-y-1/2 lg:right-[7%]">
          {b.capas.map((p, i) => (
            <div key={p.id} style={{ rotate: `${(i - 1) * 9}deg`, translate: `0 ${i === 1 ? -14 : 12}px`, zIndex: i === 1 ? 1 : 0 }} className="-ml-10 w-28 border-3 border-white shadow-2xl shadow-black sm:w-32 lg:w-56"><Capa produto={p} /></div>
          ))}
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink via-42% to-transparent to-75% sm:bg-linear-to-r sm:from-24% sm:via-ink/75 sm:via-46% sm:to-68% lg:from-0% lg:via-ink/80 lg:via-35% lg:to-60%" />
      <div className="caixa pt-56 pb-20 sm:py-16">
        <div className="sm:max-w-88 md:max-w-96 lg:max-w-lg lg:pl-10 xl:max-w-2xl">
          <T className="titulo text-[clamp(2.9rem,7vw,6rem)]">{b.titulo} <span className="block text-red">{b.destaque}</span></T>
          <p className="mt-4 max-w-md text-base sm:max-w-80 lg:max-w-md text-[#e0e0e0] sm:text-lg">{b.texto}</p>
          <Link href={b.href} className="btn titulo mt-7 min-h-13 -skew-x-6 rounded-none px-8 text-2xl">{b.botao}</Link>
        </div>
      </div>
    </div>
  );
}

export function Carousel({ banners }: { banners: Banner[] }) {
  const [i, setI] = useState(0);
  const [parado, setParado] = useState(false);
  const [sobre, setSobre] = useState(false);
  const toque = useRef<number | null>(null);
  const ir = (n: number) => setI((n + banners.length) % banners.length);

  useEffect(() => {
    if (parado || sobre || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => !document.hidden && setI((i + 1) % banners.length), 6500);
    return () => clearTimeout(t);
  }, [i, parado, sobre, banners.length]);

  const seta = "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-ink/80 transition-colors hover:border-red hover:bg-red lg:grid";
  return (
    <section aria-roledescription="carrossel" aria-label="Destaques da loja" className="relative border-b border-red"
      onMouseEnter={() => setSobre(true)} onMouseLeave={() => setSobre(false)} onFocus={() => setSobre(true)} onBlur={() => setSobre(false)}
      onTouchStart={(e) => { toque.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - (toque.current ?? 0);
        if (toque.current !== null && Math.abs(d) > 50) ir(i + (d < 0 ? 1 : -1));
        toque.current = null;
      }}>
      <div className="grid overflow-hidden">
        {banners.map((b, n) => (
          <div key={b.titulo} role="group" aria-roledescription="slide" aria-label={`${n + 1} de ${banners.length}`} inert={n !== i}
            className={`[grid-area:1/1] transition-opacity duration-700 ${n === i ? "z-1 opacity-100" : "opacity-0"}`}>
            <HeroBanner b={b} principal={n === 0} visivel={n === i} />
          </div>
        ))}
      </div>
      <button type="button" onClick={() => ir(i - 1)} aria-label="Banner anterior" className={`${seta} left-3`}><ChevronLeft aria-hidden /></button>
      <button type="button" onClick={() => ir(i + 1)} aria-label="Próximo banner" className={`${seta} right-3`}><ChevronRight aria-hidden /></button>
      <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center">
        {banners.map((b, n) => (
          <button key={b.titulo} type="button" onClick={() => ir(n)} aria-label={`Ir para o banner ${n + 1}`} aria-current={n === i} className="grid h-11 w-9 place-items-center">
            <span className={`h-2 -skew-x-12 transition-all ${n === i ? "w-8 bg-red" : "w-4 bg-white/60"}`} />
          </button>
        ))}
        <button type="button" onClick={() => setParado((p) => !p)} aria-label={parado ? "Retomar troca automática" : "Pausar troca automática"} className="grid size-11 place-items-center">{parado ? <Play size={17} aria-hidden /> : <Pause size={17} aria-hidden />}</button>
      </div>
    </section>
  );
}
