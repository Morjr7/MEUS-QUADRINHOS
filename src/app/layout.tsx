import "@fontsource-variable/inter/wght.css";
import "@fontsource/barlow-condensed/latin-800-italic.css";
import type { Metadata, Viewport } from "next";
import { Definicoes } from "@/components/arte/Definicoes";
import { Sacola } from "@/components/carrinho/Sacola";
import { Avisos } from "@/components/layout/Avisos";
import { BarraInferior } from "@/components/layout/BarraInferior";
import { FaixaBeneficios } from "@/components/layout/FaixaBeneficios";
import { Flutuantes } from "@/components/layout/Flutuantes";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BarraComparar } from "@/components/produto/Comparador";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Meus Quadrinhos | HQs, mangás e graphic novels", template: "%s | Meus Quadrinhos" },
  description: site.description,
  openGraph: { siteName: site.name, locale: "pt_BR", type: "website" },
  twitter: { card: "summary_large_image" },
  applicationName: site.name,
  appleWebApp: { title: site.name, capable: true, statusBarStyle: "black" },
  formatDetection: { telephone: false },
  robots: site.demo ? { index: false, follow: false } : undefined,
};
export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a href="#conteudo" className="btn fixed top-2 left-2 z-60 -translate-y-20 focus:translate-y-0">Pular para o conteúdo</a>
        <Definicoes />
        <FaixaBeneficios />
        <Header />
        <main id="conteudo" className="flex-1">{children}</main>
        <Footer />
        <BarraComparar />
        <Sacola />
        <Flutuantes />
        <BarraInferior />
        <Avisos />
      </body>
    </html>
  );
}
