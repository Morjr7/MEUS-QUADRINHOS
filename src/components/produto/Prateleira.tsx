"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { Produto } from "@/lib/types";
import { ProductCard } from "./ProductCard";

/** Fileira horizontal com encaixe; arrasta no toque e usa setas no desktop. */
export function Prateleira({ produtos, rotulo }: { produtos: Produto[]; rotulo: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const mover = (s: number) => ref.current?.scrollBy({ left: s * ref.current.clientWidth * 0.8, behavior: "smooth" });
  const seta = "absolute top-1/3 z-10 hidden size-12 place-items-center rounded-full border border-blue bg-ink transition-colors hover:bg-blue md:grid";
  return (
    <div className="relative" role="group" aria-label={rotulo}>
      <button type="button" onClick={() => mover(-1)} aria-label={`Voltar em ${rotulo}`} className={`${seta} -left-3`}><ChevronLeft aria-hidden /></button>
      <ul ref={ref} className="-mx-1 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain px-1 pt-2 pb-4 sm:gap-5">
        {produtos.map((p) => <li key={p.id} className="w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[22.5%] xl:w-[18.4%]"><ProductCard produto={p} /></li>)}
      </ul>
      <button type="button" onClick={() => mover(1)} aria-label={`Avançar em ${rotulo}`} className={`${seta} -right-3`}><ChevronRight aria-hidden /></button>
    </div>
  );
}
