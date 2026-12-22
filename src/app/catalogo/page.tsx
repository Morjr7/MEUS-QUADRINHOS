import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogo } from "@/components/catalogo/Catalogo";
import { BannerPagina, GradeCarregando } from "@/components/ui/basicos";

export const metadata: Metadata = { title: "Catálogo de HQs e mangás", description: "Filtre por editora, categoria, personagem, formato e preço e encontre sua próxima leitura.", alternates: { canonical: "/catalogo" } };
export default function Pagina() {
  return (
    <>
      <BannerPagina titulo="Catálogo" sub="Explore nosso universo de histórias e encontre sua próxima leitura." lema={["Heróis, aventuras", "e muito mais!"]} />
      <Suspense fallback={<div className="caixa py-8"><GradeCarregando /></div>}><Catalogo /></Suspense>
    </>
  );
}
