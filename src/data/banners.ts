import type { Banner } from "@/components/inicio/Carousel";
import { buscarPorSlug } from "@/lib/catalogo";

const capas = (...s: string[]) => s.map((x) => buscarPorSlug(x)!);

export const banners: Banner[] = [
  { titulo: "Seu próximo universo", destaque: "começa aqui.", texto: "Explore histórias épicas, descubra novos heróis e encontre as HQs que merecem um lugar na sua coleção.", botao: "Explorar catálogo", href: "/catalogo", cena: "universo" },
  { titulo: "Grandes histórias", destaque: "da Marvel", texto: "Fênix Negra, Guerra Civil, A Queda de Murdock: os arcos que todo mundo cita, reunidos em um só lugar.", botao: "Ver Marvel", href: "/catalogo?editora=marvel", cena: "piloto" },
  { titulo: "Universo DC:", destaque: "a noite é longa", texto: "De Gotham às infinitas Terras, comece pelos clássicos que mudaram os quadrinhos.", botao: "Ver DC", href: "/catalogo?editora=dc-comics", cena: "vigilante" },
  { titulo: "Mangás", destaque: "imperdíveis", texto: "Primeiros volumes para começar hoje e perder a noção da hora.", botao: "Ver mangás", href: "/catalogo?categoria=mangas", cena: "espadachim" },
  { titulo: "Lançamentos", destaque: "da semana", texto: "Pré-vendas e títulos que acabaram de entrar no catálogo.", botao: "Ver lançamentos", href: "/catalogo?ordem=lancamentos", cena: "sentinela" },
  { titulo: "Ofertas", destaque: "selecionadas", texto: "HQs, encadernados e boxes com preço menor. A lombada fica linda na estante do mesmo jeito.", botao: "Ver ofertas", href: "/catalogo?oferta=1", cena: "explosao", capas: capas("homem-aranha-a-ultima-cacada-de-kraven", "batman-o-cavaleiro-das-trevas", "demon-slayer-volume-1") },
];
