"use client";
import { Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Capa } from "@/components/arte/Capa";
import { moeda, precoFinal } from "@/lib/catalogo";
import { adicionar, avisar } from "@/lib/store";
import type { Produto } from "@/lib/types";

export function CompreJunto({ produtos }: { produtos: Produto[] }) {
  const [sel, setSel] = useState(() => produtos.map((p) => p.id));
  const marcados = produtos.filter((p) => sel.includes(p.id));
  const soma = marcados.reduce((s, p) => s + precoFinal(p), 0);
  return (
    <section aria-labelledby="junto" className="border-t border-line bg-n1 py-12">
      <div className="caixa">
        <h2 id="junto" className="titulo text-4xl sm:text-5xl">Compre junto</h2>
        <p className="mt-2 text-[#c4c4c4]">Histórias que combinam com esta. Desmarque o que não quiser levar.</p>
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <ul className="grid gap-4 md:grid-cols-3 md:gap-8">
            {produtos.map((p, i) => {
              const on = sel.includes(p.id);
              return (
                <li key={p.id} className="relative">
                  {i > 0 && <Plus size={20} aria-hidden className="absolute top-1/2 -left-6.5 hidden -translate-y-1/2 text-red md:block" />}
                  <div className={`flex h-full items-center gap-3 rounded-xl border p-3 transition-colors ${on ? "border-blue bg-blue/10" : "border-[#3d3d3d] bg-n2"}`}>
                    <label className="flex cursor-pointer items-center gap-3">
                      <input type="checkbox" checked={on} onChange={() => setSel((s) => (on ? s.filter((x) => x !== p.id) : [...s, p.id]))} aria-label={`Incluir ${p.nome}`} className="size-5 shrink-0 accent-red" />
                      <Capa produto={p} className={`w-20 shrink-0 rounded-sm transition-opacity ${on ? "" : "opacity-45"}`} sizes="80px" />
                    </label>
                    <div className="min-w-0">
                      {i === 0 && <p className="text-xs font-semibold text-blue-soft">Esta HQ</p>}
                      {i ? <Link href={`/produto/${p.slug}`} className="line-clamp-3 text-sm font-semibold hover:underline">{p.nome}</Link> : <p className="line-clamp-3 text-sm font-semibold">{p.nome}</p>}
                      <p className="mt-1.5 font-bold tabular-nums">{moeda(precoFinal(p))}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="painel p-5">
            <p aria-live="polite" className="text-sm text-[#c4c4c4]">{marcados.length} {marcados.length === 1 ? "HQ selecionada" : "HQs selecionadas"}<strong className="mt-1 block text-3xl text-white tabular-nums">{moeda(soma)}</strong></p>
            <button type="button" disabled={!marcados.length} className="btn mt-4 w-full" onClick={() => {
              const n = marcados.filter((p) => adicionar(p.id)).length;
              if (n > 1) avisar({ texto: `${n} HQs no carrinho!`, detalhe: marcados.map((p) => p.nome).join(", "), link: { href: "/carrinho", nome: "Ver carrinho" } });
            }}><ShoppingCart size={18} aria-hidden /> {marcados.length > 1 ? `Adicionar as ${marcados.length}` : "Adicionar ao carrinho"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
