"use client";
import { Heart, ShoppingCart } from "lucide-react";
import { disponibilidade } from "@/lib/catalogo";
import { adicionar, alternarFavorito, useFavoritos } from "@/lib/store";
import type { Produto } from "@/lib/types";

export function FavoriteButton({ produto: p, texto, className = "" }: { produto: Produto; texto?: boolean; className?: string }) {
  const on = useFavoritos().includes(p.id);
  return (
    <button type="button" onClick={() => alternarFavorito(p.id)} aria-pressed={on} aria-label={`Favoritar ${p.nome}`}
      className={texto ? `btn-linha ${className}` : `grid size-11 place-items-center rounded-full border border-white/20 bg-ink/85 transition-colors hover:border-red ${className}`}>
      <Heart size={20} aria-hidden className={`transition-transform duration-200 ${on ? "scale-110 fill-red text-red" : ""}`} />
      {texto && (on ? "Nos favoritos" : "Favoritar")}
    </button>
  );
}

export function BotaoCarrinho({ produto: p, className = "" }: { produto: Produto; className?: string }) {
  const d = disponibilidade(p);
  return (
    <button type="button" disabled={d === "esgotado"} onClick={() => adicionar(p.id)} aria-label={d === "esgotado" ? `${p.nome} esgotado` : `Adicionar ${p.nome} ao carrinho`} className={`btn px-3 ${className}`}>
      <ShoppingCart size={17} aria-hidden /> {d === "esgotado" ? "Esgotado" : d === "pre-venda" ? "Reservar" : "Comprar"}
    </button>
  );
}
