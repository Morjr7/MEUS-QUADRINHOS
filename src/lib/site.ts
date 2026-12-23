const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

/** Configuração central da loja. Preencha os campos vazios antes de publicar. */
export const site = {
  name: "Meus Quadrinhos",
  description:
    "Loja especializada em HQs, mangás e graphic novels. Explore o catálogo, descubra lançamentos e encontre a próxima história da sua coleção.",
  url: process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000"),
  /** true = preços, estoque e notas são fictícios. Avisos aparecem na interface e buscadores são bloqueados. */
  demo: true,
  /** Canais oficiais: o que ficar vazio não aparece no site. */
  email: "",
  whatsapp: "",
  social: [] as { label: string; url: string }[],
};
