"use client";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { fecharAviso, useAvisos } from "@/lib/store";

export function Avisos() {
  const avisos = useAvisos();
  const comBarra = usePathname().startsWith("/produto/"); // barra fixa de compra no celular
  return (
    <div aria-live="polite" className={`pointer-events-none fixed inset-x-4 ${comBarra ? "bottom-[calc(9rem+env(safe-area-inset-bottom))]" : "bottom-[calc(5rem+env(safe-area-inset-bottom))]"} lg:bottom-4 z-50 flex flex-col items-end gap-3 sm:left-auto sm:w-96`}>
      {avisos.map((a) => (
        <div key={a.id} className="aviso pointer-events-auto flex w-full items-start gap-3 rounded-xl border border-blue bg-n2 p-4 shadow-2xl shadow-black">
          <span className="grid size-9 shrink-0 -skew-x-6 place-items-center bg-red"><Check size={20} aria-hidden /></span>
          <div className="min-w-0 flex-1">
            <p className="titulo text-xl">{a.texto}</p>
            {a.detalhe && <p className="mt-1 truncate text-sm text-[#c4c4c4]">{a.detalhe}</p>}
            {a.link && <Link href={a.link.href} onClick={() => fecharAviso(a.id)} className="link mt-2 inline-block text-sm font-semibold">{a.link.nome}</Link>}
          </div>
          <button type="button" onClick={() => fecharAviso(a.id)} aria-label="Fechar aviso" className="-m-2 grid size-10 place-items-center text-mute hover:text-white"><X size={18} aria-hidden /></button>
        </div>
      ))}
    </div>
  );
}
