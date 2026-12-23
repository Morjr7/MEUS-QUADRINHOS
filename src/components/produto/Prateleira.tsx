"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Produto } from "@/lib/types";
import { ProductCard } from "./ProductCard";

/** Fileira horizontal com encaixe; arrasta no toque e usa setas no desktop. */
export function Prateleira({ produtos, rotulo }: { produtos: Produto[]; rotulo: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [pode, setPode] = useState({ antes: false, depois: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      const antes = el.scrollLeft > 4, depois = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
      setPode((x) => (x.antes === antes && x.depois === depois ? x : { antes, depois }));
    };
    const o = new ResizeObserver(medir);
    o.observe(el);
    el.addEventListener("scroll", medir, { passive: true });
    return () => { o.disconnect(); el.removeEventListener("scroll", medir); };
  }, [produtos.length]);
  const mover = (s: number) => ref.current?.scrollBy({ left: s * ref.current.clientWidth * 0.8, behavior: "smooth" });
  const seta = "absolute top-1/3 z-10 hidden size-12 place-items-center rounded-full border border-blue bg-ink transition-[color,background-color,opacity] hover:bg-blue disabled:pointer-events-none disabled:opacity-0 md:grid";
  return (
    <div className="relative" role="group" aria-label={rotulo}>
      <button type="button" disabled={!pode.antes} onClick={() => mover(-1)} aria-label={`Voltar em ${rotulo}`} className={`${seta} -left-3`}><ChevronLeft aria-hidden /></button>
      <ul ref={ref} className="-mx-1 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain px-1 pt-2 pb-4 sm:gap-5">
        {produtos.map((p) => <li key={p.id} className="w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[22.5%] xl:w-[18.4%]"><ProductCard produto={p} /></li>)}
      </ul>
      <button type="button" disabled={!pode.depois} onClick={() => mover(1)} aria-label={`Avançar em ${rotulo}`} className={`${seta} -right-3`}><ChevronRight aria-hidden /></button>
    </div>
  );
}
