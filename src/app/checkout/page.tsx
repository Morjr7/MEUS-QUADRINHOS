import type { Metadata } from "next";
import { Checkout } from "@/components/carrinho/Checkout";
import { BannerPagina } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Finalizar compra", description: "Finalize seu pedido na Meus Quadrinhos." };
export default function Pagina() { return <><BannerPagina titulo="Finalizar compra" /><Checkout /></>; }
