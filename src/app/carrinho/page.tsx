import type { Metadata } from "next";
import { ShoppingCart } from "@/components/carrinho/ShoppingCart";
import { BannerPagina } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Carrinho", description: "Revise as HQs do seu carrinho antes de finalizar a compra." };
export default function Pagina() { return <><BannerPagina titulo="Carrinho" /><ShoppingCart /></>; }
