import type { Metadata } from "next";
import { Comparador } from "@/components/produto/Comparador";
import { BannerPagina } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Comparar HQs", description: "Compare preço, formato, autores e história de até 4 HQs." };
export default function Pagina() { return <><BannerPagina titulo="Comparar" sub="Até 4 HQs lado a lado." /><div className="caixa py-10"><Comparador /></div></>; }
