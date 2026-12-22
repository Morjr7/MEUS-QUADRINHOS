"use client";
import { useSearchParams } from "next/navigation";
import { categoriasNoticia, noticias } from "@/data/noticias";
import { CardNoticia } from "./CardNoticia";

export function Portal() {
  const cat = useSearchParams().get("categoria");
  const lista = cat ? noticias.filter((n) => n.categoria === cat) : noticias;
  const [primeira, ...resto] = lista;
  return (
    <>
      <h2 className="sr-only">Matérias</h2>
      <ul aria-label="Categorias" className="mb-8 flex gap-2 overflow-x-auto pb-2">{[null, ...categoriasNoticia].map((c) => (
        <li key={c ?? "todas"} className="shrink-0"><button type="button" aria-pressed={cat === c} onClick={() => window.history.replaceState(null, "", c ? `/noticias?categoria=${encodeURIComponent(c)}` : "/noticias")} className={`titulo min-h-11 -skew-x-6 border px-4 text-xl transition-colors ${cat === c ? "border-red bg-red" : "border-[#3d3d3d] hover:border-blue-soft"}`}>{c ?? "Todas"}</button></li>))}</ul>
      {primeira ? <div className="space-y-5"><CardNoticia n={primeira} destaque /><ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{resto.map((n) => <li key={n.slug}><CardNoticia n={n} /></li>)}</ul></div> : <p className="py-12 text-center">Nenhuma matéria nesta categoria.</p>}
    </>
  );
}
