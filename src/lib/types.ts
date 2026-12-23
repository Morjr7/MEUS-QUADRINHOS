export type Motivo =
  | "cidade" | "espiral" | "mascara" | "raio" | "espada" | "planeta" | "olho"
  | "explosao" | "onda" | "montanha" | "chama" | "capa" | "teia" | "cristal" | "janela" | "caveira"
  | "aranha" | "morcego" | "superman" | "escudo" | "martelo" | "ferro" | "garras" | "amazona"
  | "demolidor" | "joias" | "rorschach" | "fawkes" | "coringa"
  | "hulk" | "pantera" | "wolverine" | "deadpool" | "flash" | "lanterna" | "visao" | "alien" | "palha" | "ninja" | "motosserra" | "sonho" | "caderno" | "capsula" | "tridente" | "capitao" | "warlock" | "diabo" | "surfista" | "coruja" | "esferas" | "luto" | "elektra" | "carta" | "pegaso" | "tita" | "espiao";

export type Tinta = "vermelho" | "azul" | "preto" | "papel" | "duo" | "noite";

export type Disponibilidade = "disponivel" | "ultimas" | "pre-venda" | "esgotado";

export interface Produto {
  id: number;
  slug: string;
  nome: string;
  editora: string;
  roteirista: string;
  ilustrador: string;
  /** Ano da publicação original da obra. */
  ano: number;
  categorias: string[];
  personagens: string[];
  descricao: string;
  formato: string;
  preco: number;
  precoPromocional?: number;
  estoque: number;
  preVenda: boolean;
  nota: number;
  avaliacoes: number;
  vendas: number;
  /** Quanto maior, mais recente no catálogo. */
  chegada: number;
  maisVendido: boolean;
  lancamento: boolean;
  /** Obra inventada para demonstração. */
  ficticio: boolean;
  /** Arte ilustrativa, usada enquanto não houver imagem licenciada. */
  arte: { motivo: Motivo; tinta: Tinta };
  /** Caminho de imagens licenciadas, ex.: /capas/watchmen.webp. A primeira é a capa. */
  imagens?: string[];
  paginas?: number;
  isbn?: string;
  classificacao?: string;
}
