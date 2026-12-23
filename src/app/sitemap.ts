import type { MetadataRoute } from "next";
import { ajuda } from "@/data/ajuda";
import { herois } from "@/data/herois";
import { noticias } from "@/data/noticias";
import { produtos } from "@/lib/catalogo";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/catalogo", "/editoras", "/personagens", "/noticias", "/contato", "/sobre", ...produtos.map((p) => `/produto/${p.slug}`), ...herois.map((h) => `/personagens/${h.slug}`), ...noticias.map((n) => `/noticias/${n.slug}`), ...Object.keys(ajuda).map((s) => `/ajuda/${s}`)].map((u) => ({ url: site.url + u }));
}
