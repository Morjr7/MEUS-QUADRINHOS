"use client";
import { CircleUserRound, Heart, House, LayoutGrid, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { abrirSacola, useCarrinho, useFavoritos, useSacola } from "@/lib/store";

/** Navegação do polegar, só abaixo de lg. Altura: 4rem mais a área segura do aparelho. */
export function BarraInferior() {
  const path = usePathname();
  const { quantidade } = useCarrinho();
  const favoritos = useFavoritos().length;
  const sacola = useSacola();
  const base = "relative flex h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-semibold";
  const selo = (n: number) => n > 0 && <span className="absolute -top-2 left-3 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-red px-1 text-[10px] font-bold text-white tabular-nums">{n}</span>;
  const item = (href: string, nome: string, I: typeof House, on: boolean, n = 0) => (
    <li><Link href={href} aria-current={on ? "page" : undefined} aria-label={n ? `${nome}, ${n}` : nome} className={`${base} ${on ? "text-red-soft" : "text-[#d0d0d0]"}`}>
      {on && <span aria-hidden="true" className="absolute top-0 h-0.75 w-9 -skew-x-12 bg-red" />}<span className="relative"><I size={22} aria-hidden />{selo(n)}</span>{nome}</Link></li>
  );
  return (
    <nav aria-label="Atalhos" className="barra-inferior fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-5">
        {item("/", "Início", House, path === "/")}
        {item("/catalogo", "Catálogo", LayoutGrid, path === "/catalogo" || path.startsWith("/produto"))}
        {item("/favoritos", "Favoritos", Heart, path === "/favoritos", favoritos)}
        <li><button type="button" onClick={() => abrirSacola(true)} aria-expanded={sacola} aria-label={quantidade ? `Abrir carrinho, ${quantidade} ${quantidade > 1 ? "itens" : "item"}` : "Abrir carrinho"} className={`${base} ${path === "/carrinho" ? "text-red-soft" : "text-[#d0d0d0]"}`}><span className="relative"><ShoppingCart size={22} aria-hidden />{selo(quantidade)}</span>Carrinho</button></li>
        {item("/conta", "Conta", CircleUserRound, path === "/conta")}
      </ul>
    </nav>
  );
}
