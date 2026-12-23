"use client";
import { useEffect } from "react";
import { CabecaSecao } from "@/components/ui/basicos";
import { buscarPorId } from "@/lib/catalogo";
import { marcarVisto, useVistos } from "@/lib/store";
import { Prateleira } from "./Prateleira";

/** Registra a visita à página de um produto. */
export function MarcarVisto({ id }: { id: number }) {
  useEffect(() => marcarVisto(id), [id]);
  return null;
}

export function VistosRecentemente({ menos }: { menos?: number }) {
  const lista = useVistos().filter((id) => id !== menos).flatMap((id) => buscarPorId(id) ?? []);
  if (!lista.length) return null;
  return (
    <section className="border-t border-line py-14">
      <div className="caixa">
        <CabecaSecao titulo="Vistos recentemente" sub="Continue de onde parou." />
        <Prateleira produtos={lista} rotulo="Vistos recentemente" />
      </div>
    </section>
  );
}
