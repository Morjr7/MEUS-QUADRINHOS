"use client";
import { Filter, FunnelX, LayoutGrid, List, Plus, Search, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { startTransition, useEffect, useMemo, useOptimistic, useRef, useState } from "react";
import { ProductGrid } from "@/components/produto/ProductCard";
import { Gaveta } from "@/components/ui/Gaveta";
import { Vazio } from "@/components/ui/basicos";
import { faixas, nomeDe, notas, ordens } from "@/data/taxonomia";
import { filtrar, gruposFiltro, lerFiltros, moeda, ordenar } from "@/lib/catalogo";
import { Pagination } from "./Pagination";
import { ProductFilters, type Mudar } from "./ProductFilters";

const POR_PAGINA = 12;

export function Catalogo() {
  // Otimista: a caixa marca na hora, sem esperar o roteador confirmar a nova URL.
  const [qs, setQs] = useOptimistic(useSearchParams().toString());
  const sp = useMemo(() => new URLSearchParams(qs), [qs]);
  const topo = useRef<HTMLDivElement>(null);
  const [gaveta, setGaveta] = useState(false);
  const f = useMemo(() => lerFiltros(sp), [sp]);
  const ordem = ordens.some((o) => o.id === sp.get("ordem")) ? sp.get("ordem")! : f.q ? "relevancia" : "mais-vendidos";
  const lista = sp.get("ver") === "lista";
  const resultado = useMemo(() => ordem === "relevancia" ? filtrar(f) : ordenar(filtrar(f), ordem), [f, ordem]);
  const paginas = Math.max(1, Math.ceil(resultado.length / POR_PAGINA));
  const pagina = Math.min(paginas, Math.max(1, Math.trunc(Number(sp.get("pagina"))) || 1));
  /** "Carregar mais" soma páginas: mostra de `de` até `pagina`. */
  const de = Math.min(pagina, Math.max(1, Math.trunc(Number(sp.get("de"))) || pagina));
  const visiveis = resultado.slice((de - 1) * POR_PAGINA, pagina * POR_PAGINA);

  const navegar = (novo: string, trocar = false) =>
    startTransition(() => {
      setQs(novo);
      window.history[trocar ? "replaceState" : "pushState"](null, "", novo ? `/catalogo?${novo}` : "/catalogo");
    });
  /** Atualiza a URL sem recarregar. Mudar filtro sempre volta à página 1. */
  const mudar = (m: Parameters<Mudar>[0], trocar = false) => {
    const n = new URLSearchParams(sp);
    n.delete("pagina");
    n.delete("de");
    for (const [k, v] of Object.entries(m)) if (v) n.set(k, v); else n.delete(k);
    navegar(n.toString().replaceAll("%2C", ","), trocar);
  };
  const limpar = () => navegar("");

  const chips: { nome: string; tirar: () => void }[] = [
    ...(f.q ? [{ nome: `“${f.q}”`, tirar: () => mudar({ q: null }) }] : []),
    ...(f.oferta ? [{ nome: "Em oferta", tirar: () => mudar({ oferta: null }) }] : []),
    ...gruposFiltro.flatMap((g) => f.sel[g].map((id) => ({
      nome: g === "preco" ? (faixas.find((x) => x.id === id)?.nome ?? id) : g === "avaliacao" ? (notas.find((x) => x.id === id)?.nome ?? id) : nomeDe(id),
      tirar: () => mudar({ [g]: f.sel[g].filter((x) => x !== id).join(",") || null }),
    }))),
    ...(f.min !== null ? [{ nome: `A partir de ${moeda(f.min)}`, tirar: () => mudar({ min: null }) }] : []),
    ...(f.max !== null ? [{ nome: `Até ${moeda(f.max)}`, tirar: () => mudar({ max: null }) }] : []),
  ];

  const botaoVer = (ativo: boolean) => `grid size-11 place-items-center rounded-lg border transition-colors ${ativo ? "border-red bg-red" : "border-[#3d3d3d] bg-n2 hover:border-blue-soft"}`;
  const botaoLimpar = <button type="button" onClick={limpar} disabled={!chips.length} className="btn w-full"><FunnelX size={18} aria-hidden /> Limpar filtros</button>;

  return (
    <div className="margens">
      <div className="caixa">
        <div className="gap-6 bg-ink lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
          <aside aria-label="Filtros" className="hidden self-start rounded-b-xl border border-t-0 border-blue bg-n1 p-5 lg:block">
            <h2 className="titulo mb-3 flex items-center gap-3 border-b border-[#3d3d3d] pb-4 text-3xl"><Filter size={26} fill="currentColor" aria-hidden className="text-red" /> Filtros</h2>
            <ProductFilters f={f} mudar={(m) => mudar(m)} />
            <div className="mt-3">{botaoLimpar}</div>
          </aside>

          <div ref={topo} className="min-w-0 scroll-mt-36 px-0 py-5 pb-14 sm:px-4 lg:pl-0">
            <BuscaCatalogo q={f.q} buscar={(q) => mudar({ q: q || null }, true)} />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <p role="status" className="mr-auto max-sm:basis-[calc(100%-7.5rem)]">Exibindo <strong>{visiveis.length}</strong> de <strong>{resultado.length}</strong> {resultado.length === 1 ? "produto" : "produtos"}</p>
              <button type="button" onClick={() => setGaveta(true)} className="btn-linha px-4 max-sm:order-2 lg:hidden"><Filter size={17} aria-hidden /> Filtros{chips.length > 0 && ` (${chips.length})`}</button>
              <label className="flex items-center gap-3 text-sm max-sm:order-2 max-sm:flex-1"><span className="max-md:sr-only">Ordenar por:</span>
                <select value={ordem} onChange={(e) => mudar({ ordem: e.target.value === "relevancia" ? null : e.target.value })} className="campo sm:w-auto sm:pr-8">{f.q && <option value="relevancia">Mais relevantes</option>}{ordens.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}</select>
              </label>
              <div className="flex gap-2" role="group" aria-label="Modo de exibição">
                <button type="button" aria-pressed={!lista} aria-label="Ver em grade" onClick={() => mudar({ ver: null })} className={botaoVer(!lista)}><LayoutGrid size={20} aria-hidden /></button>
                <button type="button" aria-pressed={lista} aria-label="Ver em lista" onClick={() => mudar({ ver: "lista" })} className={botaoVer(lista)}><List size={20} aria-hidden /></button>
              </div>
            </div>
            {chips.length > 0 && (
              <ul aria-label="Filtros aplicados" className="mt-4 flex flex-wrap gap-2">
                {chips.map((c) => (
                  <li key={c.nome}><button type="button" onClick={c.tirar} aria-label={`Remover filtro ${c.nome}`} className="flex min-h-9 items-center gap-1.5 rounded-md border border-blue bg-blue/20 px-3 text-sm hover:bg-blue/40">{c.nome}<X size={15} aria-hidden /></button></li>
                ))}
              </ul>
            )}
            <div className="mt-5">
              {visiveis.length ? <ProductGrid produtos={visiveis} lista={lista} nivel="h2" /> : (
                <Vazio titulo="Nenhuma HQ encontrada" texto="Não encontramos produtos com esses critérios. Experimente ajustar seus filtros.">
                  <button type="button" onClick={limpar} className="btn">Ver todo o catálogo</button>
                </Vazio>
              )}
            </div>
            {pagina < paginas && (
              <div className="mt-8 text-center"><button type="button" onClick={() => mudar({ de: String(de), pagina: String(pagina + 1) }, true)} className="btn-linha min-h-13 px-8 text-base"><Plus size={18} aria-hidden /> Carregar mais {Math.min(POR_PAGINA, resultado.length - pagina * POR_PAGINA)} HQs</button></div>
            )}
            <Pagination pagina={pagina} total={paginas} ir={(n) => { mudar({ pagina: n > 1 ? String(n) : null }); topo.current?.scrollIntoView(); }} />
          </div>
        </div>
      </div>
      <Gaveta aberta={gaveta} fechar={() => setGaveta(false)} titulo="Filtros" rodape={
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={limpar} disabled={!chips.length} className="btn-linha px-2 disabled:opacity-40">Limpar filtros</button>
          <button type="button" onClick={() => setGaveta(false)} className="btn px-2">Ver {resultado.length} {resultado.length === 1 ? "HQ" : "HQs"}</button>
        </div>}>
        <ProductFilters f={f} mudar={(m) => mudar(m)} />
      </Gaveta>
    </div>
  );
}

/** Busca dentro do catálogo, somada aos filtros. Atualiza enquanto a pessoa digita. */
function BuscaCatalogo({ q, buscar }: { q: string; buscar: (q: string) => void }) {
  const campo = useRef<HTMLInputElement>(null);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  const ultima = useRef(buscar);
  useEffect(() => { ultima.current = buscar; });
  useEffect(() => () => clearTimeout(espera.current), []);
  // Acompanha mudanças vindas de fora (limpar filtros, voltar), sem atrapalhar quem está digitando.
  useEffect(() => { if (campo.current && document.activeElement !== campo.current) campo.current.value = q; }, [q]);
  const agora = () => { clearTimeout(espera.current); ultima.current(campo.current!.value.trim()); };
  return (
    <form role="search" aria-label="Buscar no catálogo" onSubmit={(e) => { e.preventDefault(); agora(); }} className="relative">
      <Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-blue-soft" />
      <input ref={campo} type="search" defaultValue={q} aria-label="Buscar dentro do catálogo" placeholder="Filtrar por título, autor ou personagem" autoComplete="off" enterKeyHint="search"
        onChange={() => { clearTimeout(espera.current); espera.current = setTimeout(agora, 300); }} className="campo pl-10!" />
    </form>
  );
}
