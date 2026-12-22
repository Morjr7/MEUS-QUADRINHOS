"use client";
import Link from "next/link";
import { GradeCarregando, Vazio } from "@/components/ui/basicos";
import { buscarPorId } from "@/lib/catalogo";
import { useFavoritos, usePronto } from "@/lib/store";
import { ProductGrid } from "./ProductCard";

export function ListaFavoritos() {
  const pronto = usePronto();
  const lista = useFavoritos().flatMap((id) => buscarPorId(id) ?? []);
  if (!pronto) return <GradeCarregando n={4} />;
  return lista.length ? <ProductGrid produtos={lista} nivel="h2" /> : <Vazio titulo="Nenhum favorito ainda" texto="Toque no coração de uma HQ para guardá-la nesta lista."><Link href="/catalogo" className="btn">Explorar catálogo</Link></Vazio>;
}
