"use client";
import { BookMarked, Building2, ChevronUp, CircleDollarSign, Drama, PackageCheck, Shapes, Star } from "lucide-react";
import { useState } from "react";
import { categorias, disponibilidades, editoras, faixas, formatos, notas, personagens, type Opcao } from "@/data/taxonomia";
import { contar, type Filtros, type Grupo } from "@/lib/catalogo";

const grupos: { id: Grupo; nome: string; icone: typeof Star; opcoes: Opcao[]; aberto?: boolean }[] = [
  { id: "editora", nome: "Editora", icone: Building2, opcoes: editoras, aberto: true },
  { id: "categoria", nome: "Categoria", icone: Shapes, opcoes: categorias, aberto: true },
  { id: "preco", nome: "Preço", icone: CircleDollarSign, opcoes: faixas, aberto: true },
  { id: "personagem", nome: "Personagens e universos", icone: Drama, opcoes: personagens },
  { id: "formato", nome: "Formato", icone: BookMarked, opcoes: formatos },
  { id: "disponibilidade", nome: "Disponibilidade", icone: PackageCheck, opcoes: disponibilidades },
  { id: "avaliacao", nome: "Avaliação", icone: Star, opcoes: notas },
];

export type Mudar = (m: Record<string, string | null>) => void;

function FaixaLivre({ f, mudar }: { f: Filtros; mudar: Mudar }) {
  const [min, setMin] = useState(f.min?.toString() ?? "");
  const [max, setMax] = useState(f.max?.toString() ?? "");
  const invertido = min !== "" && max !== "" && Number(min) > Number(max);
  const campo = (rotulo: string, v: string, set: (s: string) => void) => (
    <label className="min-w-0 flex-1 text-xs text-mute">{rotulo}
      <input type="number" inputMode="numeric" min="0" step="any" placeholder="R$" value={v} onChange={(e) => set(e.target.value)} className="campo mt-1 px-2" />
    </label>
  );
  return (
    <form className="mt-3" onSubmit={(e) => { e.preventDefault(); if (!invertido) mudar({ min: min || null, max: max || null }); }}>
      <div className="flex items-end gap-2">{campo("Mínimo", min, setMin)}{campo("Máximo", max, setMax)}<button className="btn-linha px-3" aria-label="Aplicar faixa de preço">OK</button></div>
      {invertido && <p role="alert" className="mt-2 text-xs text-red-soft">O mínimo precisa ser menor que o máximo.</p>}
    </form>
  );
}

export function ProductFilters({ f, mudar }: { f: Filtros; mudar: Mudar }) {
  return (
    <div className="divide-y divide-[#3d3d3d]">
      {grupos.map(({ id, nome, icone: Icone, opcoes, aberto }) => {
        const n = contar(f, id);
        const sel = f.sel[id];
        return (
          <details key={id} open={aberto || sel.length > 0} className="expande group py-1.5">
            <summary className="flex min-h-11 items-center gap-2.5 text-sm font-bold">
              <Icone size={17} aria-hidden className="shrink-0 text-blue-soft" /> <span className="flex-1">{nome}</span>
              {sel.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-red text-xs">{sel.length}</span>}
              <ChevronUp size={18} aria-hidden className="rotate-180 transition-transform group-open:rotate-0" />
            </summary>
            <fieldset className="pb-3">
              <legend className="sr-only">{nome}</legend>
              {opcoes.map((o) => {
                const on = sel.includes(o.id);
                const qtd = n(o.id);
                return (
                  <label key={o.id} className={`flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-1 text-sm hover:bg-n4 lg:min-h-8 ${!qtd && !on ? "text-[#8a8a8a]" : ""}`}>
                    <input type="checkbox" checked={on} className="size-4.5 shrink-0 accent-red"
                      onChange={() => mudar({ [id]: (on ? sel.filter((x) => x !== o.id) : [...sel, o.id]).join(",") || null })} />
                    <span className="flex-1">{o.nome}</span>
                    <span className="text-xs text-mute tabular-nums" aria-label={`${qtd} produtos`}>{qtd}</span>
                  </label>
                );
              })}
              {id === "preco" && <FaixaLivre key={`${f.min}-${f.max}`} f={f} mudar={mudar} />}
            </fieldset>
          </details>
        );
      })}
    </div>
  );
}
