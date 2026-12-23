import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name, short_name: "Quadrinhos", description: site.description, lang: "pt-BR", start_url: "/", display: "standalone",
    background_color: "#000000", theme_color: "#000000", categories: ["shopping", "books"],
    icons: [
      { src: "/brand/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icone-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icone-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [{ name: "Catálogo", url: "/catalogo" }, { name: "Ofertas", url: "/catalogo?oferta=1" }, { name: "Rastrear pedido", url: "/rastrear" }],
  };
}
