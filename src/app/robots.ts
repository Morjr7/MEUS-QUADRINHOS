import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  return site.demo ? { rules: { userAgent: "*", disallow: "/" } } : { rules: { userAgent: "*", disallow: ["/conta", "/checkout", "/carrinho"] }, sitemap: `${site.url}/sitemap.xml` };
}
