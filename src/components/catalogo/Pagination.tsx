import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({ pagina, total, ir }: { pagina: number; total: number; ir: (n: number) => void }) {
  if (total < 2) return null;
  const base = "titulo grid h-11 min-w-11 place-items-center rounded-lg border px-3 text-xl transition-colors disabled:cursor-not-allowed disabled:opacity-40";
  const livre = "border-[#3d3d3d] bg-n2 not-disabled:hover:border-blue-soft";
  return (
    <nav aria-label="Páginas do catálogo" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <button type="button" disabled={pagina === 1} onClick={() => ir(pagina - 1)} aria-label="Página anterior" className={`${base} ${livre}`}><span className="flex items-center gap-1"><ChevronLeft size={18} aria-hidden /><span className="max-sm:hidden">Anterior</span></span></button>
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <button key={n} type="button" onClick={() => ir(n)} aria-label={`Página ${n}`} aria-current={n === pagina ? "page" : undefined} className={`${base} ${n === pagina ? "border-red bg-red" : livre}`}>{n}</button>
      ))}
      <button type="button" disabled={pagina === total} onClick={() => ir(pagina + 1)} aria-label="Próxima página" className={`${base} ${livre}`}><span className="flex items-center gap-1"><span className="max-sm:hidden">Próxima</span><ChevronRight size={18} aria-hidden /></span></button>
    </nav>
  );
}
