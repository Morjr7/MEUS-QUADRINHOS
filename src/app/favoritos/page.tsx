import type { Metadata } from "next";
import { ListaFavoritos } from "@/components/produto/ListaFavoritos";
import { BannerPagina } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Favoritos", description: "As HQs que você salvou para ler depois." };
export default function Pagina() { return <><BannerPagina titulo="Favoritos" sub="As histórias que você separou para depois." /><div className="caixa py-10"><ListaFavoritos /></div></>; }
