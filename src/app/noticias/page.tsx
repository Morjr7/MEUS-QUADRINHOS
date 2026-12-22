import type { Metadata } from "next";
import { Suspense } from "react";
import { Portal } from "@/components/noticias/Portal";
import { BannerPagina, GradeCarregando } from "@/components/ui/basicos";
export const metadata: Metadata = { title: "Notícias e matérias", description: "Guias de leitura, adaptações e curiosidades do mundo dos quadrinhos." };
export default function Pagina() { return <><BannerPagina titulo="Do universo geek" sub="Guias, bastidores e histórias por trás das histórias." /><div className="caixa py-10"><Suspense fallback={<GradeCarregando n={4} />}><Portal /></Suspense></div></>; }
