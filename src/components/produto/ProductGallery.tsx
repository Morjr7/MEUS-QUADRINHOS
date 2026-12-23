"use client";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Capa } from "@/components/arte/Capa";
import { Motivo } from "@/components/arte/Motivo";
import { SeloMQ } from "@/components/arte/SeloMQ";
import { tintas } from "@/components/arte/Capa";
import { nomeDe } from "@/data/taxonomia";
import type { Produto } from "@/lib/types";

function Arte({ p }: { p: Produto }) {
  const t = tintas[p.arte.tinta];
  return <svg viewBox="0 0 300 450" className="block aspect-2/3 w-full" role="img" aria-label={`Arte ilustrativa de ${p.nome}, sem título`}><rect width="300" height="450" fill={t.fundo} /><g transform="translate(-75 -190) scale(1.5)"><Motivo nome={p.arte.motivo} c={t} /></g></svg>;
}
function Verso({ p }: { p: Produto }) {
  return (
    <div role="img" aria-label={`Contracapa ilustrativa de ${p.nome}`} className="@container aspect-2/3 w-full" style={{ background: tintas[p.arte.tinta].fundo }}>
      <div className="flex h-full flex-col justify-between p-[9cqw]">
        <div className="bg-ink p-[7cqw] text-white"><p className="titulo text-[9cqw]">{p.nome}</p><p className="mt-[4cqw] text-[4.4cqw] leading-relaxed">{p.descricao}</p></div>
        <div className="flex items-end justify-between bg-white p-[4cqw] text-ink"><span className="text-[4cqw] font-semibold">{nomeDe(p.editora)}<br />Arte de demonstração</span><SeloMQ className="w-[22cqw]" /></div>
      </div>
    </div>
  );
}

export function ProductGallery({ produto: p }: { produto: Produto }) {
  const [i, setI] = useState(0);
  const zoom = useRef<HTMLDialogElement>(null);
  const vistas = p.imagens?.length
    ? p.imagens.map((src, n) => ({ nome: n ? `Imagem ${n + 1}` : "Capa", el: <span className="relative block aspect-2/3"><Image src={src} alt={`${p.nome}, imagem ${n + 1}`} fill sizes="(max-width: 1024px) 90vw, 480px" className="object-contain" priority={!n} /></span> }))
    : [{ nome: "Capa", el: <Capa produto={p} className="w-full" /> }, { nome: "Contracapa", el: <Verso p={p} /> }, { nome: "Detalhe da arte", el: <Arte p={p} /> }];
  const ir = (n: number) => setI((n + vistas.length) % vistas.length);
  const toque = useRef<number | null>(null);
  const arrastou = useRef(false);
  const gestos = {
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); ir(i + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(i - 1); }
    },
    onTouchStart: (e: React.TouchEvent) => { toque.current = e.touches.length === 1 ? e.touches[0].clientX : null; arrastou.current = false; },
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = toque.current === null ? 0 : e.changedTouches[0].clientX - toque.current;
      toque.current = null;
      if (Math.abs(dx) > 45) { arrastou.current = true; ir(i + (dx < 0 ? 1 : -1)); }
    },
  };
  const setas = (fora: string) => vistas.length > 1 && ([[-1, "Imagem anterior", ChevronLeft, "left-2"], [1, "Próxima imagem", ChevronRight, "right-2"]] as const).map(([n, nome, I, lado]) => (
    <button key={nome} type="button" aria-label={nome} onClick={(e) => { e.stopPropagation(); ir(i + n); }} className={`absolute top-1/2 ${lado} z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/85 transition-colors hover:border-red hover:bg-red ${fora}`}><I size={22} aria-hidden /></button>
  ));
  return (
    <div role="group" aria-label="Galeria de imagens" {...gestos} className="flex flex-col-reverse gap-4 sm:flex-row">
      <ul className="flex gap-3 sm:w-20 sm:flex-col">
        {vistas.map((v, n) => (
          <li key={v.nome} className="w-16 sm:w-full"><button type="button" onClick={() => setI(n)} aria-label={`Ver ${v.nome}`} aria-current={n === i} className={`block w-full overflow-hidden rounded-md border-2 transition-colors ${n === i ? "border-red" : "border-[#3d3d3d] hover:border-blue-soft"}`}><span className="pointer-events-none block">{v.el}</span></button></li>
        ))}
      </ul>
      <div className="min-w-0 flex-1">
        <div className="relative mx-auto max-w-md touch-pan-y">
        {setas("")}
        <button type="button" onClick={() => { if (arrastou.current) arrastou.current = false; else zoom.current?.showModal(); }} aria-label={`Ampliar ${vistas[i].nome}`} className="group relative mx-auto block w-full max-w-md overflow-hidden rounded-xl border border-[#3d3d3d] text-left">
          {vistas[i].el}
          <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full border border-white/20 bg-ink/85"><ZoomIn size={20} aria-hidden /></span>
        </button>
        </div>
        <p aria-live="polite" className="sr-only">{vistas[i].nome}, imagem {i + 1} de {vistas.length}</p>
        {!p.imagens?.length && <p className="mt-3 text-center text-xs text-mute">Imagens ilustrativas. A capa da edição real é diferente.</p>}
      </div>
      <dialog ref={zoom} aria-label={`${p.nome} ampliada`} onClick={() => { if (arrastou.current) arrastou.current = false; else zoom.current?.close(); }} className="m-auto bg-transparent backdrop:bg-ink/90">
        <button type="button" aria-label="Fechar" className="absolute top-2 right-2 z-10 grid size-11 place-items-center rounded-full bg-ink"><X aria-hidden /></button>
        {setas("")}
        <div className="w-[min(92vw,calc(92dvh*2/3))]">{vistas[i].el}</div>
      </dialog>
    </div>
  );
}
