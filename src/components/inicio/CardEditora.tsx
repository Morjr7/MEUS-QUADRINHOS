import Link from "next/link";
import { Capa } from "@/components/arte/Capa";
import type { editoras } from "@/data/taxonomia";
import { ordenar, produtos } from "@/lib/catalogo";

/** Identifica a editora por nome e capas ilustrativas, sem usar logotipos oficiais. */
export function CardEditora({ editora: e }: { editora: (typeof editoras)[number] }) {
  const lista = ordenar(produtos.filter((p) => p.editora === e.id), "mais-vendidos");
  return (
    <Link href={`/catalogo?editora=${e.id}`} className="group relative flex h-44 overflow-hidden rounded-xl border border-[#3d3d3d] bg-n2 transition-colors hover:border-blue-soft sm:h-52">
      <span aria-hidden="true" className="absolute inset-0 z-1 bg-linear-to-r from-n2 from-35% to-transparent to-75%" />
      <span className="relative z-2 flex flex-col justify-end p-4 sm:justify-center sm:p-6">
        <span className="titulo text-2xl xs:text-3xl [paint-order:stroke] [-webkit-text-stroke:6px_#101010] sm:text-5xl">{e.nome}</span>
        <span className="mt-1.5 max-w-44 text-sm text-[#d0d0d0] max-sm:hidden">{e.frase}</span>
        <span className="mt-1 text-sm font-semibold text-blue-soft [paint-order:stroke] [-webkit-text-stroke:4px_#101010] sm:mt-3">{lista.length} títulos</span>
      </span>
      <span aria-hidden="true" className="absolute -top-6 -right-6 flex rotate-12 gap-2 transition-transform duration-300 group-hover:-translate-x-2 sm:-top-8">
        {lista.slice(0, 2).map((p) => <Capa key={p.id} produto={p} className="w-24 max-sm:first:hidden sm:w-36" />)}
      </span>
    </Link>
  );
}
