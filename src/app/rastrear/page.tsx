import type { Metadata } from "next";
import { Rastrear } from "@/components/pedido/Rastrear";
import { BannerPagina } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Rastrear pedido", description: "Consulte o andamento do seu pedido pelo número e e-mail." };
export default function Pagina() { return <><BannerPagina titulo="Rastrear pedido" sub="Use o número do pedido e o e-mail da compra." /><div className="caixa py-12"><Rastrear /></div></>; }
