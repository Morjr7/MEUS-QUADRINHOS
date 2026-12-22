import type { Metadata } from "next";
import { Suspense } from "react";
import { Conta } from "@/components/conta/Conta";
import { BannerPagina } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Minha conta", description: "Acompanhe pedidos, endereços e favoritos." };
export default function Pagina() { return <><BannerPagina titulo="Minha conta" /><div className="caixa py-10"><Suspense><Conta /></Suspense></div></>; }
