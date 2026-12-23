"use client";
import { useSyncExternalStore } from "react";
import { buscarPorId, precoFinal } from "./catalogo";
import type { Pagamento, Totais } from "./comercial";

type Bruto = Record<string, unknown>;
/** Lista de objetos que têm os campos esperados; o resto é descartado. */
const objetos = <T,>(campos: Record<string, "string" | "number" | "object">) => (v: unknown) =>
  (Array.isArray(v) ? v : []).filter((x: Bruto | null) => x && typeof x === "object" && Object.entries(campos).every(([k, t]) => typeof x[k] === t && x[k] !== null)) as T[];
/** Ids de produtos que ainda existem, sem repetição. */
const ids = (v: unknown) => [...new Set((Array.isArray(v) ? v : []).filter((x): x is number => !!buscarPorId(x)))];
const textoOuNada = (v: unknown) => (typeof v === "string" ? v : null);

/** Estado persistido em localStorage e sincronizado entre abas. `limpar` descarta o que estiver corrompido ou antigo. */
function criarStore<T>(chave: string, inicial: T, limpar: (v: unknown) => T) {
  let valor = inicial;
  let carregado = false;
  const ouvintes = new Set<() => void>();
  const ler = () => {
    try {
      const bruto = localStorage.getItem(chave);
      valor = bruto ? limpar(JSON.parse(bruto)) : inicial;
    } catch {
      valor = inicial;
    }
  };
  const get = () => {
    if (typeof window === "undefined") return inicial;
    if (!carregado) {
      carregado = true;
      ler();
      window.addEventListener("storage", (e) => {
        if (e.key === chave || e.key === null) {
          ler();
          ouvintes.forEach((f) => f());
        }
      });
    }
    return valor;
  };
  const set = (muda: (atual: T) => T) => {
    valor = muda(get());
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      /* navegação privada ou cota cheia: segue só em memória */
    }
    ouvintes.forEach((f) => f());
  };
  const assinar = (f: () => void) => {
    ouvintes.add(f);
    return () => void ouvintes.delete(f);
  };
  const use = () => useSyncExternalStore(assinar, get, () => inicial);
  return { get, set, use };
}

/** false no servidor e na hidratação; evita mostrar "vazio" antes de ler o navegador. */
const nada = () => () => {};
export const usePronto = () => useSyncExternalStore(nada, () => true, () => false);

/* ---------- avisos ---------- */
export interface Aviso { id: number; texto: string; detalhe?: string; link?: { href: string; nome: string } }
let avisos: Aviso[] = [];
const vazio: Aviso[] = [];
const ouvintesAviso = new Set<() => void>();
let seq = 0;
const publicar = (a: Aviso[]) => { avisos = a; ouvintesAviso.forEach((f) => f()); };
export const fecharAviso = (id: number) => publicar(avisos.filter((x) => x.id !== id));
export function avisar(a: Omit<Aviso, "id">) {
  const id = ++seq;
  publicar([...avisos.slice(-1), { ...a, id }]);
  setTimeout(() => fecharAviso(id), 4500);
}
export const useAvisos = () =>
  useSyncExternalStore((f) => { ouvintesAviso.add(f); return () => void ouvintesAviso.delete(f); }, () => avisos, () => vazio);

/* ---------- carrinho ---------- */
export interface ItemCarrinho { id: number; qtd: number }
const LIMITE = 10;
export const maximo = (id: number) => Math.min(LIMITE, buscarPorId(id)?.estoque ?? 0);
const carrinho = criarStore<ItemCarrinho[]>("mq:carrinho", [], (v) =>
  objetos<ItemCarrinho>({ id: "number", qtd: "number" })(v).filter((i, n, l) => buscarPorId(i.id) && Number.isInteger(i.qtd) && i.qtd > 0 && l.findIndex((x) => x.id === i.id) === n).map((i) => ({ id: i.id, qtd: Math.min(i.qtd, LIMITE) })));

export const useCarrinho = () => {
  const itens = carrinho.use().flatMap((i) => {
    const produto = buscarPorId(i.id);
    return produto ? [{ ...i, produto }] : [];
  });
  const subtotal = itens.reduce((s, i) => s + i.produto.preco * i.qtd, 0);
  const total = itens.reduce((s, i) => s + precoFinal(i.produto) * i.qtd, 0);
  return { itens, subtotal, total, descontos: subtotal - total, quantidade: itens.reduce((s, i) => s + i.qtd, 0) };
};

export function adicionar(id: number, qtd = 1) {
  const p = buscarPorId(id);
  const max = maximo(id);
  if (!p || !max) return false;
  const atual = carrinho.get().find((i) => i.id === id)?.qtd ?? 0;
  if (atual >= max) {
    avisar({ texto: "Limite atingido", detalhe: `Você já tem ${atual} un. de ${p.nome} no carrinho.`, link: { href: "/carrinho", nome: "Ver carrinho" } });
    return false;
  }
  const nova = Math.min(atual + qtd, max);
  carrinho.set((c) => (atual ? c.map((i) => (i.id === id ? { id, qtd: nova } : i)) : [...c, { id, qtd: nova }]));
  avisar({ texto: "Produto adicionado ao carrinho!", detalhe: p.nome, link: { href: "/carrinho", nome: "Ver carrinho" } });
  return true;
}
export const mudarQtd = (id: number, qtd: number) =>
  carrinho.set((c) => c.map((i) => (i.id === id ? { id, qtd: Math.max(1, Math.min(qtd, maximo(id))) } : i)));
export const remover = (id: number) => carrinho.set((c) => c.filter((i) => i.id !== id));
export const esvaziar = () => carrinho.set(() => []);

/* ---------- favoritos ---------- */
const favoritos = criarStore<number[]>("mq:favoritos", [], ids);
export const useFavoritos = favoritos.use;
export function alternarFavorito(id: number) {
  const tem = favoritos.get().includes(id);
  favoritos.set((f) => (tem ? f.filter((x) => x !== id) : [...f, id]));
  avisar({
    texto: tem ? "Removido dos favoritos" : "Salvo nos favoritos",
    detalhe: buscarPorId(id)?.nome,
    link: tem ? undefined : { href: "/favoritos", nome: "Ver favoritos" },
  });
}

/* ---------- conta (demonstração, só neste navegador) ---------- */
export interface Endereco { cep: string; rua: string; numero: string; complemento: string; bairro: string; cidade: string; uf: string }
export interface Conta { nome: string; email: string; telefone: string; sal: string; hash: string; enderecos: Endereco[] }
const contas = criarStore<Conta[]>("mq:contas", [], objetos<Conta>({ nome: "string", email: "string", telefone: "string", sal: "string", hash: "string", enderecos: "object" }));
const sessao = criarStore<string | null>("mq:sessao", null, textoOuNada);

async function derivar(senha: string, sal: string) {
  const enc = new TextEncoder();
  const chave = await crypto.subtle.importKey("raw", enc.encode(senha), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(sal), iterations: 200_000 }, chave, 256);
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function useConta() {
  const lista = contas.use();
  const email = sessao.use();
  return lista.find((c) => c.email === email) ?? null;
}
/** Retorna uma mensagem de erro, ou null se deu certo. */
export async function cadastrar(nome: string, email: string, senha: string) {
  const e = email.trim().toLowerCase();
  if (contas.get().some((c) => c.email === e)) return "Já existe uma conta com este e-mail. Tente entrar.";
  const sal = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16)).join("");
  const hash = await derivar(senha, sal);
  contas.set((c) => [...c, { nome: nome.trim(), email: e, telefone: "", sal, hash, enderecos: [] }]);
  sessao.set(() => e);
  return null;
}
export async function entrar(email: string, senha: string) {
  const c = contas.get().find((x) => x.email === email.trim().toLowerCase());
  if (!c || (await derivar(senha, c.sal)) !== c.hash) return "E-mail ou senha não conferem.";
  sessao.set(() => c.email);
  return null;
}
/** Retorna uma mensagem de erro, ou null se deu certo. */
export async function trocarSenha(atual: string, nova: string) {
  const c = contas.get().find((x) => x.email === sessao.get());
  if (!c || (await derivar(atual, c.sal)) !== c.hash) return "A senha atual não confere.";
  const hash = await derivar(nova, c.sal);
  contas.set((l) => l.map((x) => (x.email === c.email ? { ...x, hash } : x)));
  return null;
}
/** Rascunho do checkout: vale só para esta aba. */
const CHAVE_RASCUNHO = "mq:rascunho";
export function lerRascunho<T>(): Partial<T> {
  try { return JSON.parse(sessionStorage.getItem(CHAVE_RASCUNHO) ?? "{}") as Partial<T>; } catch { return {}; }
}
export function guardarRascunho(v: unknown) {
  try { if (v) sessionStorage.setItem(CHAVE_RASCUNHO, JSON.stringify(v)); else sessionStorage.removeItem(CHAVE_RASCUNHO); } catch { /* sem armazenamento */ }
}
export const sair = () => { guardarRascunho(null); sessao.set(() => null); };
export const atualizarConta = (muda: Partial<Pick<Conta, "nome" | "telefone" | "enderecos">>) =>
  contas.set((l) => l.map((c) => (c.email === sessao.get() ? { ...c, ...muda } : c)));
export function excluirConta() {
  const e = sessao.get();
  pedidos.set((l) => l.filter((p) => p.conta !== e));
  contas.set((l) => l.filter((c) => c.email !== e));
  sair();
}

/* ---------- pedidos ---------- */
export type StatusPedido = "aguardando" | "pago" | "separacao" | "enviado" | "entregue" | "cancelado";
export interface Pedido {
  numero: string; data: string; conta: string | null; nome: string; email: string;
  itens: { id: number; nome: string; qtd: number; preco: number }[];
  totais: Totais; cupom: string | null; envio: string; pagamento: Pagamento; parcelas: number; endereco: Endereco; status: StatusPedido;
  /** Página de pagamento do provedor, para retomar depois. */
  link?: string;
}
export const pedidos = criarStore<Pedido[]>("mq:pedidos:2", [], objetos<Pedido>({ numero: "string", data: "string", email: "string", itens: "object", totais: "object", endereco: "object", status: "string" }));
export const registrarPedido = (p: Omit<Pedido, "data" | "conta" | "status">) =>
  pedidos.set((l) => [{ ...p, data: new Date().toISOString(), conta: sessao.get(), status: "aguardando" }, ...l]);
export const mudarStatus = (numero: string, status: StatusPedido) =>
  pedidos.set((l) => l.map((p) => (p.numero === numero ? { ...p, status } : p)));
/** Coloca de volta no carrinho o que ainda tem estoque. */
export function comprarDeNovo(p: Pedido) {
  let n = 0;
  for (const i of p.itens) {
    const max = maximo(i.id);
    if (!max) continue;
    n++;
    carrinho.set((c) => (c.some((x) => x.id === i.id) ? c : [...c, { id: i.id, qtd: Math.min(i.qtd, max) }]));
  }
  avisar({ texto: n ? "Itens de volta no carrinho" : "Itens esgotados", detalhe: n < p.itens.length ? "Alguns títulos não têm mais estoque." : undefined, link: n ? { href: "/carrinho", nome: "Ver carrinho" } : undefined });
}

/* ---------- cupom, vistos, comparação, sacola ---------- */
export const cupomAtivo = criarStore<string | null>("mq:cupom", null, textoOuNada);
const vistos = criarStore<number[]>("mq:vistos", [], ids);
export const useVistos = vistos.use;
export const marcarVisto = (id: number) => vistos.set((v) => [id, ...v.filter((x) => x !== id)].slice(0, 12));
const comparar = criarStore<number[]>("mq:comparar", [], (v) => ids(v).slice(0, 4));
export const useComparar = comparar.use;
export const MAX_COMPARAR = 4;
export const limparComparar = () => comparar.set(() => []);
export function alternarComparar(id: number) {
  const l = comparar.get();
  if (l.includes(id)) return comparar.set((c) => c.filter((x) => x !== id));
  if (l.length >= MAX_COMPARAR) return avisar({ texto: "Comparação cheia", detalhe: `Compare até ${MAX_COMPARAR} HQs por vez.`, link: { href: "/comparar", nome: "Ver comparação" } });
  comparar.set((c) => [...c, id]);
}
let sacola = false;
const ouvintesSacola = new Set<() => void>();
export const abrirSacola = (v: boolean) => { sacola = v; ouvintesSacola.forEach((f) => f()); };
export const useSacola = () => useSyncExternalStore((f) => { ouvintesSacola.add(f); return () => void ouvintesSacola.delete(f); }, () => sacola, () => false);

/* ---------- avaliações do visitante ---------- */
export interface Avaliacao { produto: number; email: string; autor: string; nota: number; texto: string; data: string }
export const avaliacoes = criarStore<Avaliacao[]>("mq:avaliacoes", [], objetos<Avaliacao>({ produto: "number", email: "string", autor: "string", nota: "number", texto: "string", data: "string" }));
export const avaliar = (a: Avaliacao) =>
  avaliacoes.set((l) => [a, ...l.filter((x) => !(x.produto === a.produto && x.email === a.email))]);
