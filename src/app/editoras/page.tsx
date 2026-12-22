import type { Metadata } from "next";
import { CardEditora } from "@/components/inicio/CardEditora";
import { BannerPagina } from "@/components/ui/basicos";
import { editoras } from "@/data/taxonomia";

export const metadata: Metadata = { title: "Editoras", description: "Explore HQs e mangás por editora: Marvel, DC Comics, Panini, JBC, DarkSide e independentes." };
export default function Pagina() {
  return (
    <>
      <BannerPagina titulo="Editoras" sub="Escolha uma editora para ver todos os títulos dela no catálogo." />
      <ul className="caixa grid grid-cols-2 gap-3 py-12 sm:gap-5 lg:grid-cols-3">{editoras.map((e) => <li key={e.id}><CardEditora editora={e} /></li>)}</ul>
    </>
  );
}
