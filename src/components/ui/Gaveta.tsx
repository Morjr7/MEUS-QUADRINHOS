"use client";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

/** Painel lateral sobre <dialog>: foco preso, Esc e camada superior nativos. */
export function Gaveta({ aberta, fechar, titulo, lado = "esq", children, rodape }: {
  aberta: boolean; fechar: () => void; titulo: string; lado?: "esq" | "dir"; children: React.ReactNode; rodape?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (aberta && !d?.open) d?.showModal();
    if (!aberta && d?.open) d.close();
  }, [aberta]);
  return (
    <dialog ref={ref} onClose={fechar} onClick={(e) => e.target === ref.current && fechar()} aria-label={titulo} className={`gaveta ${lado}`}>
      <div className="flex min-h-full flex-col">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ink py-2 pr-2 pl-5">
          <p className="titulo text-2xl">{titulo}</p>
          <button type="button" onClick={fechar} aria-label="Fechar" className="grid size-11 place-items-center rounded-lg hover:bg-n4"><X aria-hidden /></button>
        </div>
        <div className="flex-1 p-5">{children}</div>
        {rodape && <div className="sticky bottom-0 border-t border-line bg-ink p-4">{rodape}</div>}
      </div>
    </dialog>
  );
}
