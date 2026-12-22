import type { Metadata } from "next";
import { Suspense } from "react";
import { PaginaPedido } from "@/components/pedido/PaginaPedido";
import { BannerPagina } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Seu pedido", description: "Acompanhe pagamento e entrega do seu pedido.", robots: { index: false } };
export default function Pagina() { return <><BannerPagina titulo="Seu pedido" /><Suspense><PaginaPedido /></Suspense></>; }
