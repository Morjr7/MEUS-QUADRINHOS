"use client";
import { CircleUserRound, Heart, Menu, Search, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { FaixaTopo } from "@/components/arte/Cenas";
import { Gaveta } from "@/components/ui/Gaveta";
import { abrirSacola, useCarrinho, useConta, useFavoritos } from "@/lib/store";
import { Navigation } from "./Navigation";
import { SearchBar } from "./SearchBar";

function Atalho({ href, nome, n, children, rotulo, className = "", aoClicar }: { aoClicar?: (e: React.MouseEvent) => void; href: string; nome: string; n?: number; children: React.ReactNode; rotulo?: string; className?: string }) {
  return (
    <Link href={href} onClick={aoClicar} aria-label={rotulo ?? nome} className={`flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2.5 text-sm font-semibold transition-colors hover:bg-white/15 ${className}`}>
      <span className="relative">
        {children}
        {!!n && <span className="absolute -top-2.5 -right-2.5 grid h-5 min-w-5 place-items-center rounded-full bg-red px-1 text-[11px] font-bold tabular-nums">{n}</span>}
      </span>
      <span className="hidden max-w-28 truncate xl:block">{nome}</span>
    </Link>
  );
}

export function Header() {
  const [menu, setMenu] = useState(false);
  const [busca, setBusca] = useState(false);
  const [rolou, setRolou] = useState(false);
  const { quantidade } = useCarrinho();
  const favoritos = useFavoritos();
  const conta = useConta();

  useEffect(() => {
    // Histerese: a altura muda ao compactar, então os limites de ida e volta são diferentes.
    const f = () => setRolou((r) => (r ? scrollY > 20 : scrollY > 190));
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-ink">
      <div className="relative border-b border-line lg:border-0">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className={`absolute inset-0 hidden transition-transform duration-300 lg:block ${rolou ? "-translate-y-16" : ""}`}><FaixaTopo /></div>
          <div className="reticula absolute inset-y-0 left-0 w-1/3 text-red-deep" />
          <div className="absolute inset-0 bg-ink/45 lg:bg-transparent" />
        </div>
        <div className={`caixa relative flex items-center gap-2 transition-[height] duration-300 lg:gap-8 ${rolou ? "h-14 lg:h-16" : "h-17 lg:h-44"}`}>
          <button type="button" onClick={() => setMenu(true)} aria-label="Abrir menu" className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-white/15 lg:hidden"><Menu aria-hidden /></button>
          <Link href="/" className="mr-auto shrink-0 lg:mr-0">
            <Image src="/brand/logo.webp" alt="Meus Quadrinhos, página inicial" width={1080} height={354} priority sizes="(max-width: 1024px) 160px, 330px"
              className={`h-auto transition-[width] duration-300 ${rolou ? "w-32 lg:w-44" : "w-36 lg:w-64 2xl:w-80"}`} />
          </Link>
          <div className={`hidden min-w-0 flex-1 lg:block xl:mr-42 ${rolou ? "" : "lg:max-xl:mt-3.5 lg:max-xl:self-start"}`}><SearchBar /></div>
          <div className={`flex shrink-0 items-center rounded-xl bg-ink/90 lg:border lg:border-white/15 lg:p-1 ${rolou ? "" : "lg:mt-3 lg:self-start"}`}>
            <button type="button" onClick={() => setBusca((b) => !b)} aria-expanded={busca} aria-label="Pesquisar" className="grid size-11 place-items-center rounded-lg hover:bg-white/15 lg:hidden"><Search aria-hidden size={23} /></button>
            <Atalho href="/conta" nome={conta ? conta.nome.split(" ")[0] : "Minha conta"} rotulo="Minha conta" className="max-sm:hidden"><CircleUserRound size={23} aria-hidden /></Atalho>
            <Atalho href="/favoritos" nome="Favoritos" n={favoritos.length} rotulo={`Favoritos, ${favoritos.length} itens`} className="max-xs:hidden"><Heart size={23} aria-hidden /></Atalho>
            <Atalho href="/carrinho" nome="Carrinho" n={quantidade} rotulo={`Carrinho, ${quantidade} ${quantidade === 1 ? "item" : "itens"}`} aoClicar={(e) => { if (e.metaKey || e.ctrlKey || ["/carrinho", "/checkout"].includes(location.pathname)) return; e.preventDefault(); abrirSacola(true); }}><ShoppingCart size={23} aria-hidden /></Atalho>
          </div>
        </div>
        {busca && <div className="caixa relative pb-3 lg:hidden"><SearchBar autoFocus aoIr={() => setBusca(false)} /></div>}
      </div>
      <div className="hidden border-y border-blue bg-ink lg:block">
        <div className="caixa flex justify-center"><Suspense fallback={<div className="h-14" />}><Navigation /></Suspense></div>
      </div>
      <Gaveta aberta={menu} fechar={() => setMenu(false)} titulo="Menu">
        <Suspense><Navigation vertical aoIr={() => setMenu(false)} /></Suspense>
        <ul className="mt-5 space-y-1 border-t border-line pt-5">
          {[["/conta", "Minha conta", CircleUserRound], ["/favoritos", "Favoritos", Heart], ["/carrinho", "Carrinho", ShoppingCart]].map(([href, nome, I]) => {
            const Icone = I as typeof Heart;
            return <li key={href as string}><Link href={href as string} onClick={() => setMenu(false)} className="flex min-h-12 items-center gap-3 rounded-lg px-3 font-semibold hover:bg-n4"><Icone size={19} aria-hidden />{nome as string}</Link></li>;
          })}
        </ul>
      </Gaveta>
    </header>
  );
}
