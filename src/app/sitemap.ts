import type { MetadataRoute } from "next";
import { ajuda } from "@/data/ajuda";
import { noticias } from "@/data/noticias";
import { produtos } from "@/lib/catalogo";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/catalogo", "/editoras", "/noticias", "/contato", "/sobre", ...produtos.map((p) => `/produto/${p.slug}`), ...noticias.map((n) => `/noticias/${n.slug}`), ...Object.keys(ajuda).map((s) => `/ajuda/${s}`)].map((u) => ({ url: site.url + u }));
}
