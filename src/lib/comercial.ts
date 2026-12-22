import { buscarPorId, disponibilidade, precoFinal } from "./catalogo";

/** Regras comerciais. O mesmo cálculo roda na tela e no servidor, que é quem decide o valor final. */
export const regras = {
  freteGratisAcima: 199,
  descontoPix: 0.05,
  maxParcelas: 6,
  parcelaMinima: 30,
  maxPorItem: 10,
};

export interface Cupom { codigo: string; descricao: string; tipo: "percentual" | "frete"; valor: number; minimo: number }
export const cupons: Cupom[] = [
  { codigo: "HEROI10", descricao: "10% de desconto nos produtos", tipo: "percentual", valor: 0.1, minimo: 0 },
  { codigo: "FRETEGRATIS", descricao: "Frete econômico grátis a partir de R$ 100", tipo: "frete", valor: 1, minimo: 100 },
];

export interface Frete { id: string; nome: string; prazo: string; valor: number }
/** TODO integração: trocar por cotação real (Correios, Melhor Envio) usando CEP e peso. */
export const fretes: Frete[] = [
  { id: "economico", nome: "Econômico", prazo: "6 a 10 dias úteis", valor: 14.9 },
  { id: "expresso", nome: "Expresso", prazo: "2 a 4 dias úteis", valor: 27.9 },
];

export const formasPagamento = [
  { id: "pix", nome: "Pix", detalhe: "5% de desconto e aprovação na hora" },
  { id: "cartao", nome: "Cartão de crédito", detalhe: "Em até 6x sem juros, parcela mínima de R$ 30" },
  { id: "boleto", nome: "Boleto", detalhe: "Aprovação em até 2 dias úteis" },
] as const;
export type Pagamento = (typeof formasPagamento)[number]["id"];

const c = (v: number) => Math.round(v * 100) / 100;
export const parcelas = (total: number) => Math.max(1, Math.min(regras.maxParcelas, Math.floor(total / regras.parcelaMinima)));
export const acharCupom = (codigo?: string | null) => cupons.find((x) => x.codigo === codigo?.trim().toUpperCase());

export interface Totais {
  subtotal: number; ofertas: number; cupom: number; pix: number; frete: number | null; total: number;
  freteGratis: boolean; faltaFreteGratis: number;
}

export function calcular(itens: { id: number; qtd: number }[], o: { cupom?: string | null; envio?: string; pagamento?: string } = {}): Totais {
  let subtotal = 0, produtos = 0;
  for (const { id, qtd } of itens) {
    const p = buscarPorId(id);
    if (!p) continue;
    subtotal += p.preco * qtd;
    produtos += precoFinal(p) * qtd;
  }
  subtotal = c(subtotal); produtos = c(produtos);
  const cp = acharCupom(o.cupom);
  const vale = cp && produtos >= cp.minimo ? cp : undefined;
  const cupom = vale?.tipo === "percentual" ? c(produtos * vale.valor) : 0;
  const freteGratis = produtos >= regras.freteGratisAcima || vale?.tipo === "frete";
  const f = fretes.find((x) => x.id === o.envio);
  const frete = f ? (freteGratis && f.id === "economico" ? 0 : f.valor) : null;
  const pix = o.pagamento === "pix" ? c((produtos - cupom) * regras.descontoPix) : 0;
  return {
    subtotal, ofertas: c(subtotal - produtos), cupom, pix, frete, freteGratis,
    faltaFreteGratis: Math.max(0, c(regras.freteGratisAcima - produtos)),
    total: c(produtos - cupom - pix + (frete ?? 0)),
  };
}

/** Confere estoque e limites. Retorna a mensagem de erro ou null. */
export function validarItens(itens: { id: number; qtd: number }[]) {
  if (!itens.length) return "O carrinho está vazio.";
  if (new Set(itens.map((i) => i.id)).size !== itens.length) return "Há produtos repetidos no pedido.";
  for (const i of itens) {
    const p = buscarPorId(i.id);
    if (!p) return "Um dos produtos não existe mais.";
    if (disponibilidade(p) === "esgotado") return `${p.nome} esgotou.`;
    if (!Number.isInteger(i.qtd) || i.qtd < 1 || i.qtd > Math.min(regras.maxPorItem, p.estoque)) return `Quantidade indisponível para ${p.nome}.`;
  }
  return null;
}
