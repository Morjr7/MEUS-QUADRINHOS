"use client";
import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { categoriasNoticia, noticias } from "@/data/noticias";
import { normalizar } from "@/lib/catalogo";
import { CardNoticia } from "./CardNoticia";

const indice = noticias.map((n) => ({ n, texto: normalizar([n.titulo, n.resumo, n.categoria, ...n.conteudo].join(" ")) }));

export function Portal() {
  const cat = useSearchParams().get("categoria");
  const [q, setQ] = useState("");
  const termos = normalizar(q).split(" ").filter(Boolean);
  const lista = indice.filter(({ n, texto }) => (!cat || n.categoria === cat) && termos.every((t) => texto.includes(t))).map((x) => x.n);
  const [primeira, ...resto] = lista;
  const escolher = (c: string | null) => window.history.replaceState(null, "", c ? `/noticias?categoria=${encodeURIComponent(c)}` : "/noticias");
  return (
    <>
      <h2 className="sr-only">Matérias</h2>
      <div className="mb-8 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <ul aria-label="Categorias" className="flex gap-2 overflow-x-auto px-1 py-1">{[null, ...categoriasNoticia].map((c) => (
          <li key={c ?? "todas"} className="shrink-0"><button type="button" aria-pressed={cat === c} onClick={() => escolher(c)} className={`titulo min-h-11 -skew-x-6 border px-4 text-xl transition-colors ${cat === c ? "border-red bg-red" : "border-[#3d3d3d] hover:border-blue-soft"}`}>{c ?? "Todas"}</button></li>))}</ul>
        <form role="search" aria-label="Matérias" onSubmit={(e) => e.preventDefault()} className="relative xl:w-80"><Search size={18} aria-hidden className="absolute top-1/2 left-3.5 -translate-y-1/2 text-blue-soft" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar nas matérias" placeholder="Buscar nas matérias" className="campo pl-11" /></form>
      </div>
      <p role="status" className={termos.length ? "mb-5 text-sm text-[#c4c4c4]" : "sr-only"}>{lista.length} {lista.length === 1 ? "matéria" : "matérias"}</p>
      {primeira ? <div className="space-y-5"><CardNoticia n={primeira} destaque /><ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{resto.map((n) => <li key={n.slug}><CardNoticia n={n} /></li>)}</ul></div>
        : <div className="py-14 text-center"><p className="titulo text-4xl">Nenhuma matéria encontrada</p><p className="mt-3 text-[#c4c4c4]">Tente outra palavra ou veja todas as categorias.</p><button type="button" onClick={() => { setQ(""); escolher(null); }} className="btn mt-6">Ver todas as matérias</button></div>}
    </>
  );
}
