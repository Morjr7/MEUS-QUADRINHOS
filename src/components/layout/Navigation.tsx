"use client";
import { BookOpen, BookText, Building2, Drama, Headset, House, LayoutGrid, Newspaper, Tag } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { navegacao } from "@/data/navegacao";

const icones = { inicio: House, catalogo: LayoutGrid, editoras: Building2, personagens: Drama, mangas: BookOpen, novels: BookText, ofertas: Tag, noticias: Newspaper, contato: Headset };

function useAtiva() {
  const path = usePathname();
  const sp = useSearchParams();
  if (path === "/catalogo") {
    const alvo = sp.get("oferta") === "1" ? "?oferta=1" : ["mangas", "graphic-novels"].includes(sp.get("categoria") ?? "") ? `?categoria=${sp.get("categoria")}` : "";
    return `/catalogo${alvo}`;
  }
  if (path.startsWith("/produto")) return "/catalogo";
  return navegacao.find((n) => n.href !== "/" && path.startsWith(n.href))?.href ?? path;
}

export function Navigation({ vertical, aoIr }: { vertical?: boolean; aoIr?: () => void }) {
  const ativa = useAtiva();
  return (
    <nav aria-label={vertical ? "Menu" : "Principal"}>
      <ul className={vertical ? "space-y-1" : "flex"}>
        {navegacao.map(({ href, nome, icone }) => {
          const Icone = icones[icone];
          const on = ativa === href;
          return (
            <li key={href}>
              <Link href={href} onClick={aoIr} aria-current={on ? "page" : undefined}
                className={vertical
                  ? `flex min-h-12 items-center gap-3 rounded-lg px-3 font-semibold ${on ? "bg-red/15 text-red-soft" : "hover:bg-n4"}`
                  : `flex h-14 items-center gap-2 border-y-2 px-2.5 text-[13px] font-semibold whitespace-nowrap transition-colors xl:px-3.5 xl:text-sm 2xl:px-5 ${on ? "border-red text-red-soft" : "border-transparent hover:text-blue-soft"}`}>
                <Icone size={19} aria-hidden className={vertical ? "" : "hidden xl:block"} /> {nome}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
