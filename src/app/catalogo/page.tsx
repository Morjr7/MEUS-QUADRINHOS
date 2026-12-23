import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogo } from "@/components/catalogo/Catalogo";
import Link from "next/link";
import { BannerPagina, GradeCarregando } from "@/components/ui/basicos";
import { moeda, ordenar, precoFinal, produtos } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Catálogo de HQs e mangás", description: "Filtre por editora, categoria, personagem, formato e preço e encontre sua próxima leitura.", alternates: { canonical: "/catalogo" } };
export default function Pagina() {
  return (
    <>
      <BannerPagina titulo="Catálogo" sub="Explore nosso universo de histórias e encontre sua próxima leitura." lema={["Heróis, aventuras", "e muito mais!"]} />
      <noscript>
        <ul className="caixa grid gap-3 py-8 sm:grid-cols-2 lg:grid-cols-3">
          {ordenar(produtos, "mais-vendidos").map((p) => <li key={p.id}><Link href={`/produto/${p.slug}`} className="link">{p.nome}</Link>, {moeda(precoFinal(p))}</li>)}
        </ul>
      </noscript>
      <Suspense fallback={<div className="caixa py-8"><GradeCarregando /></div>}><Catalogo /></Suspense>
    </>
  );
}
