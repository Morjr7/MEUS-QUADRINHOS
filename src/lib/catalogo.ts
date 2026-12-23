import dados from "@/data/produtos.json";
import { faixas, nomeDe } from "@/data/taxonomia";
import { site } from "./site";
import type { Disponibilidade, Produto } from "./types";

/** Fonte única de produtos. Troque por uma API ou banco sem mexer nos componentes. */
// As notas e avaliações do arquivo são fictícias: fora da demonstração elas nunca aparecem.
export const produtos = site.demo ? (dados as Produto[]) : (dados as Produto[]).map((p) => ({ ...p, nota: 0, avaliacoes: 0 }));

const porSlug = new Map(produtos.map((p) => [p.slug, p]));
const porId = new Map(produtos.map((p) => [p.id, p]));
export const buscarPorSlug = (slug: string) => porSlug.get(slug);
export const buscarPorId = (id: number) => porId.get(id);

export const precoFinal = (p: Produto) => p.precoPromocional ?? p.preco;
export const desconto = (p: Produto) =>
  p.precoPromocional ? Math.round((1 - p.precoPromocional / p.preco) * 100) : 0;

export function disponibilidade(p: Produto): Disponibilidade {
  if (p.preVenda) return "pre-venda";
  if (p.estoque === 0) return "esgotado";
  return p.estoque <= 5 ? "ultimas" : "disponivel";
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const moeda = (v: number) => brl.format(v);

export const normalizar = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const indice = new Map(
  produtos.map((p) => {
    const nome = normalizar(p.nome);
    const texto = normalizar(
      [p.nome, p.roteirista, p.ilustrador, nomeDe(p.editora), nomeDe(p.formato),
        ...p.categorias.map(nomeDe), ...p.personagens.map(nomeDe)].join(" "),
    );
    const tudo = `${texto} ${normalizar(p.descricao)}`;
    return [p.id, { nome, texto, junto: texto.replaceAll(" ", ""), tudo, palavras: [...new Set(tudo.split(" "))] }];
  }),
);

/** Nomes em inglês e apelidos que as pessoas digitam. */
const sinonimos: [RegExp, string][] = [
  [/\bspider ?man\b|\bspider\b|\bpeter parker\b/g, "homem aranha"], [/\bhomem morcego\b|\bbruce wayne\b/g, "batman"],
  [/\bhomem de aco\b|\bclark kent\b|\bsuper homem\b/g, "superman"], [/\bwonder woman\b/g, "mulher maravilha"], [/\bdaredevil\b/g, "demolidor"],
  [/\biron man\b/g, "homem de ferro"], [/\bcaptain america\b/g, "capitao america"], [/\bavengers\b/g, "vingadores"], [/\bjustice league\b/g, "liga da justica"],
  [/\bjoker\b/g, "coringa"], [/\bxmen\b/g, "x men"], [/\bvision\b/g, "visao"], [/\binvincible\b/g, "invencivel"], [/\bthe\b/g, ""],
];

/** Até uma letra trocada, faltando, sobrando ou invertida. */
function quaseIgual(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (i === a.length && i === b.length) return true;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)
    || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}
const parecida = (termo: string, palavra: string) =>
  palavra.startsWith(termo) || (termo.length >= 5 && (quaseIgual(termo, palavra) || quaseIgual(termo, palavra.slice(0, termo.length))));

/**
 * Procura do mais exato ao mais tolerante e para no primeiro nível com resultado:
 * título e dados da HQ, sinopse, e por fim palavras com um erro de digitação.
 */
export function pesquisar(consulta: string) {
  let q = normalizar(consulta);
  if (!q) return [];
  q = sinonimos.reduce((s, [de, para]) => s.replace(de, para), q).replace(/\s+/g, " ").trim() || q;
  const termos = q.split(" ");
  type Entrada = NonNullable<ReturnType<typeof indice.get>>;
  const niveis: ((x: Entrada) => number)[] = [
    (x) => (x.nome.startsWith(q) ? 4 : ` ${x.nome}`.includes(` ${q}`) ? 3 : termos.every((t) => x.texto.includes(t)) ? 2 : q.length > 4 && x.junto.includes(q.replaceAll(" ", "")) ? 1 : 0),
    (x) => (termos.every((t) => ` ${x.tudo}`.includes(` ${t}`)) ? 1 : 0),
    (x) => (termos.every((t) => x.palavras.some((w) => parecida(t, w))) ? 1 : 0),
  ];
  for (const nivel of niveis) {
    const achados = produtos.map((p) => ({ p, r: nivel(indice.get(p.id)!) })).filter((x) => x.r);
    if (achados.length) return achados.sort((a, b) => b.r - a.r || b.p.vendas - a.p.vendas).map((x) => x.p);
  }
  return [];
}

export const gruposFiltro = [
  "editora", "categoria", "personagem", "formato", "preco", "disponibilidade", "avaliacao",
] as const;
export type Grupo = (typeof gruposFiltro)[number];

export interface Filtros {
  q: string;
  sel: Record<Grupo, string[]>;
  min: number | null;
  max: number | null;
  oferta: boolean;
}

const numero = (v: string | null) => {
  if (!v) return null;
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n : null;
};

/** Os filtros vivem na URL: dá para compartilhar, favoritar e usar o botão voltar. */
export function lerFiltros(sp: URLSearchParams): Filtros {
  return {
    q: sp.get("q") ?? "",
    sel: Object.fromEntries(
      gruposFiltro.map((g) => [g, (sp.get(g) ?? "").split(",").filter(Boolean)]),
    ) as Filtros["sel"],
    min: numero(sp.get("min")),
    max: numero(sp.get("max")),
    oferta: sp.get("oferta") === "1",
  };
}

const testes: Record<Grupo, (p: Produto, id: string) => boolean> = {
  editora: (p, id) => p.editora === id,
  categoria: (p, id) => p.categorias.includes(id),
  personagem: (p, id) => p.personagens.includes(id),
  formato: (p, id) => p.formato === id,
  preco: (p, id) => {
    const f = faixas.find((x) => x.id === id);
    const v = precoFinal(p);
    return !!f && v >= f.min && v < f.max;
  },
  disponibilidade: (p, id) => {
    const d = disponibilidade(p);
    return d === id || (id === "disponivel" && d === "ultimas");
  },
  avaliacao: (p, id) => p.nota >= Number(id),
};

/** Dentro de um grupo as opções somam (OU); entre grupos elas restringem (E). */
export function filtrar(f: Filtros, ignorar?: Grupo) {
  const base = f.q ? pesquisar(f.q) : produtos;
  return base.filter((p) => {
    const v = precoFinal(p);
    if (f.min !== null && v < f.min) return false;
    if (f.max !== null && v > f.max) return false;
    if (f.oferta && !p.precoPromocional) return false;
    return gruposFiltro.every(
      (g) => g === ignorar || !f.sel[g].length || f.sel[g].some((id) => testes[g](p, id)),
    );
  });
}

/** Quantos produtos cada opção traria, considerando os demais filtros. */
export function contar(f: Filtros, grupo: Grupo) {
  const lista = filtrar(f, grupo);
  return (id: string) => lista.filter((p) => testes[grupo](p, id)).length;
}

const comparadores: Record<string, (a: Produto, b: Produto) => number> = {
  "mais-vendidos": (a, b) => b.vendas - a.vendas,
  lancamentos: (a, b) => b.chegada - a.chegada,
  "menor-preco": (a, b) => precoFinal(a) - precoFinal(b),
  "maior-preco": (a, b) => precoFinal(b) - precoFinal(a),
  "melhor-avaliados": (a, b) => b.nota - a.nota || b.avaliacoes - a.avaliacoes,
  alfabetica: (a, b) => a.nome.localeCompare(b.nome, "pt-BR"),
};
export const ordenar = (lista: Produto[], ordem: string) =>
  [...lista].sort(comparadores[ordem] ?? comparadores["mais-vendidos"]);

export function relacionados(p: Produto, n = 5) {
  const comuns = (a: string[], b: string[]) => a.filter((x) => b.includes(x)).length;
  const pontos = (o: Produto) =>
    comuns(p.personagens, o.personagens) * 3 + comuns(p.categorias, o.categorias) * 2 +
    (o.editora === p.editora ? 1 : 0) + (o.roteirista === p.roteirista ? 3 : 0);
  return produtos.filter((o) => o.id !== p.id).sort((a, b) => pontos(b) - pontos(a) || b.vendas - a.vendas).slice(0, n);
}
