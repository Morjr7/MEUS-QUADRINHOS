"use client";
import { X, ZoomIn } from "lucide-react";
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
  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      <ul className="flex gap-3 sm:w-20 sm:flex-col">
        {vistas.map((v, n) => (
          <li key={v.nome} className="w-16 sm:w-full"><button type="button" onClick={() => setI(n)} aria-label={`Ver ${v.nome}`} aria-current={n === i} className={`block w-full overflow-hidden rounded-md border-2 transition-colors ${n === i ? "border-red" : "border-[#3d3d3d] hover:border-blue-soft"}`}><span className="pointer-events-none block">{v.el}</span></button></li>
        ))}
      </ul>
      <div className="min-w-0 flex-1">
        <button type="button" onClick={() => zoom.current?.showModal()} aria-label={`Ampliar ${vistas[i].nome}`} className="group relative mx-auto block w-full max-w-md overflow-hidden rounded-xl border border-[#3d3d3d] text-left">
          {vistas[i].el}
          <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full border border-white/20 bg-ink/85"><ZoomIn size={20} aria-hidden /></span>
        </button>
        {!p.imagens?.length && <p className="mt-3 text-center text-xs text-mute">Imagens ilustrativas. A capa da edição real é diferente.</p>}
      </div>
      <dialog ref={zoom} aria-label={`${p.nome} ampliada`} onClick={() => zoom.current?.close()} className="m-auto bg-transparent backdrop:bg-ink/90">
        <button type="button" aria-label="Fechar" className="absolute top-2 right-2 z-10 grid size-11 place-items-center rounded-full bg-ink"><X aria-hidden /></button>
        <div className="w-[min(92vw,calc(92dvh*2/3))]">{vistas[i].el}</div>
      </dialog>
    </div>
  );
}
