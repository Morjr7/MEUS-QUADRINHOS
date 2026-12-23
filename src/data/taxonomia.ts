import type { Motivo, Tinta } from "@/lib/types";

export interface Opcao { id: string; nome: string }
const op = (id: string, nome: string): Opcao => ({ id, nome });

export const editoras: (Opcao & { frase: string })[] = [
  { ...op("marvel", "Marvel"), frase: "Mutantes, vigilantes e deuses" },
  { ...op("dc-comics", "DC Comics"), frase: "Lendas, sombras e multiversos" },
  { ...op("panini", "Panini"), frase: "Mangás e quadrinho brasileiro" },
  { ...op("jbc", "JBC"), frase: "Clássicos do mangá" },
  { ...op("darkside", "DarkSide"), frase: "Terror e histórias reais" },
  { ...op("independentes", "Independentes"), frase: "Autores fora do radar" },
  { ...op("outras", "Outras"), frase: "Graphic novels do mundo todo" },
];

export const categorias: (Opcao & { arte: { motivo: Motivo; tinta: Tinta } })[] = [
  { ...op("super-herois", "Super-heróis"), arte: { motivo: "superman", tinta: "vermelho" } },
  { ...op("mangas", "Mangás"), arte: { motivo: "espada", tinta: "papel" } },
  { ...op("graphic-novels", "Graphic Novels"), arte: { motivo: "janela", tinta: "azul" } },
  { ...op("terror", "Terror"), arte: { motivo: "caveira", tinta: "preto" } },
  { ...op("ficcao-cientifica", "Ficção científica"), arte: { motivo: "planeta", tinta: "duo" } },
  { ...op("fantasia", "Fantasia"), arte: { motivo: "cristal", tinta: "noite" } },
  { ...op("aventura", "Aventura"), arte: { motivo: "montanha", tinta: "vermelho" } },
  { ...op("suspense", "Suspense"), arte: { motivo: "morcego", tinta: "azul" } },
  { ...op("independentes", "HQs independentes"), arte: { motivo: "raio", tinta: "papel" } },
  { ...op("edicoes-especiais", "Edições especiais"), arte: { motivo: "escudo", tinta: "duo" } },
  { ...op("colecionaveis", "Colecionáveis"), arte: { motivo: "ferro", tinta: "azul" } },
];

export const personagens: Opcao[] = [
  op("homem-aranha", "Homem-Aranha"), op("batman", "Batman"), op("superman", "Superman"),
  op("mulher-maravilha", "Mulher-Maravilha"),
  op("homem-de-ferro", "Homem de Ferro"), op("capitao-america", "Capitão América"), op("thor", "Thor"), op("hulk", "Hulk"),
  op("wolverine", "Wolverine"), op("pantera-negra", "Pantera Negra"), op("deadpool", "Deadpool"), op("flash", "Flash"),
  op("lanterna-verde", "Lanterna Verde"), op("aquaman", "Aquaman"),
  op("x-men", "X-Men"), op("vingadores", "Vingadores"), op("liga-da-justica", "Liga da Justiça"),
  op("universo-marvel", "Universo Marvel"), op("universo-dc", "Universo DC"),
];

export const formatos: Opcao[] = [
  op("edicao-unica", "Edição única"), op("encadernado", "Encadernado"), op("capa-dura", "Capa dura"),
  op("capa-cartao", "Capa cartão"), op("colecao", "Coleção"), op("box", "Box"),
  op("edicao-especial", "Edição especial"),
];

export const faixas = [
  { id: "ate-30", nome: "Até R$ 30", min: 0, max: 30 },
  { id: "30-60", nome: "R$ 30 a R$ 60", min: 30, max: 60 },
  { id: "60-100", nome: "R$ 60 a R$ 100", min: 60, max: 100 },
  { id: "100-200", nome: "R$ 100 a R$ 200", min: 100, max: 200 },
  { id: "acima-200", nome: "Acima de R$ 200", min: 200, max: Infinity },
];

export const disponibilidades: Opcao[] = [
  op("disponivel", "Disponível"), op("ultimas", "Últimas unidades"),
  op("pre-venda", "Pré-venda"), op("esgotado", "Esgotado"),
];

export const notas: Opcao[] = [op("5", "5 estrelas"), op("4", "4 estrelas ou mais"), op("3", "3 estrelas ou mais")];

export const ordens: Opcao[] = [
  op("mais-vendidos", "Mais vendidos"), op("lancamentos", "Lançamentos"), op("menor-preco", "Menor preço"),
  op("maior-preco", "Maior preço"), op("melhor-avaliados", "Melhor avaliados"), op("alfabetica", "Ordem alfabética"),
];

const todas = [...editoras, ...categorias, ...personagens, ...formatos, ...disponibilidades];
export const nomeDe = (id: string) => todas.find((o) => o.id === id)?.nome ?? id;
