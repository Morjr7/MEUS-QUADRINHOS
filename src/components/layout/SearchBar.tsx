"use client";
import { History, Search, TrendingUp, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { Capa } from "@/components/arte/Capa";
import { nomeDe } from "@/data/taxonomia";
import { moeda, pesquisar, precoFinal } from "@/lib/catalogo";

const CHAVE = "mq:buscas";
const populares = ["Batman", "Homem-Aranha", "X-Men", "Superman", "Mangás", "Alan Moore"];
const lerRecentes = (): string[] => {
  try { const l = JSON.parse(localStorage.getItem(CHAVE) ?? "[]"); return Array.isArray(l) ? l.filter((x) => typeof x === "string").slice(0, 5) : []; } catch { return []; }
};
const gravarRecentes = (l: string[]) => { try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch { /* sem armazenamento */ } };

export function SearchBar({ aoIr, autoFocus }: { aoIr?: () => void; autoFocus?: boolean }) {
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState("");
  const [aberta, setAberta] = useState(false);
  const [ativo, setAtivo] = useState(-1);
  const [recentes, setRecentes] = useState<string[]>([]);
  const consulta = useDeferredValue(q);
  const todos = useMemo(() => pesquisar(consulta), [consulta]);
  const itens = todos.slice(0, 5);
  const vazia = aberta && !q.trim();
  const mostrar = aberta && consulta.trim().length > 1;

  const ir = (href: string) => {
    setAberta(false);
    setAtivo(-1);
    router.push(href);
    aoIr?.();
  };
  const buscar = (termo: string) => {
    const t = termo.trim();
    if (!t) return ir("/catalogo");
    const l = [t, ...lerRecentes().filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 5);
    gravarRecentes(l); setRecentes(l); setQ(t);
    ir(`/catalogo?q=${encodeURIComponent(t)}`);
  };

  return (
    <form
      role="search"
      aria-label="Loja"
      className="relative w-full"
      onSubmit={(e) => {
        e.preventDefault();
        if (ativo >= 0 && itens[ativo]) ir(`/produto/${itens[ativo].slug}`);
        else buscar(q);
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAberta(false)}
    >
      <div className="flex h-12 items-center rounded-xl border-2 border-red bg-ink/90 focus-within:border-blue-soft focus-within:ring-2 focus-within:ring-blue-soft">
        <button type="submit" aria-label="Pesquisar" className="grid h-full w-12 shrink-0 place-items-center"><Search size={22} aria-hidden /></button>
        <input
          type="search" value={q} autoFocus={autoFocus} autoComplete="off" enterKeyHint="search"
          onChange={(e) => { setQ(e.target.value); setAtivo(-1); setAberta(true); }}
          onFocus={() => { setRecentes(lerRecentes()); setAberta(true); }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && (mostrar || vazia)) { e.preventDefault(); setAberta(false); }
            if (!mostrar || !itens.length) return;
            if (e.key === "ArrowDown") { e.preventDefault(); setAtivo((a) => (a + 1) % itens.length); }
            if (e.key === "ArrowUp") { e.preventDefault(); setAtivo((a) => (a <= 0 ? itens.length : a) - 1); }
          }}
          role="combobox" aria-label="Pesquisar no catálogo" aria-expanded={mostrar} aria-controls={`${id}-lista`} aria-autocomplete="list"
          aria-activedescendant={ativo >= 0 ? `${id}-${ativo}` : undefined}
          placeholder="Pesquise por HQ, personagem, autor ou editora..."
          className="h-full min-w-0 flex-1 bg-transparent pr-4 text-base text-ellipsis outline-none placeholder:text-[#b5b5b5] sm:text-sm"
        />
      </div>
      <div hidden={!vazia} className="absolute inset-x-0 top-full z-50 mt-2 rounded-xl border border-blue bg-n1 p-4 shadow-2xl shadow-black">
        {recentes.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between"><p className="flex items-center gap-2 text-sm font-semibold"><History size={16} aria-hidden className="text-blue-soft" /> Buscas recentes</p>
              <button type="button" onClick={() => { gravarRecentes([]); setRecentes([]); }} className="min-h-10 text-sm text-mute hover:text-white hover:underline">Limpar</button></div>
            <ul>{recentes.map((t) => (
              <li key={t} className="flex items-center rounded-md hover:bg-n4"><button type="button" onClick={() => buscar(t)} className="min-h-10 min-w-0 flex-1 truncate px-2 text-left text-sm">{t}</button>
                <button type="button" aria-label={`Apagar busca ${t}`} onClick={() => { const l = recentes.filter((x) => x !== t); gravarRecentes(l); setRecentes(l); }} className="grid size-10 place-items-center text-mute hover:text-white"><X size={15} aria-hidden /></button></li>))}</ul>
          </div>
        )}
        <p className="flex items-center gap-2 text-sm font-semibold"><TrendingUp size={16} aria-hidden className="text-red" /> Sugestões</p>
        <ul className="mt-2 flex flex-wrap gap-2">{populares.map((t) => <li key={t}><button type="button" onClick={() => buscar(t)} className="min-h-10 rounded-md border border-[#3d3d3d] bg-n2 px-3 text-sm hover:border-blue-soft">{t}</button></li>)}</ul>
      </div>
      <div hidden={!mostrar} className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-blue bg-n1 shadow-2xl shadow-black">
        <ul role="listbox" id={`${id}-lista`} aria-label="Sugestões">
          {itens.map((p, i) => (
            <li key={p.id} role="option" id={`${id}-${i}`} aria-selected={i === ativo}>
              <Link href={`/produto/${p.slug}`} tabIndex={-1} onClick={() => { setAberta(false); aoIr?.(); }}
                className={`flex items-center gap-3 px-3 py-2 ${i === ativo ? "bg-n5" : "hover:bg-n4"}`}>
                <Capa produto={p} className="w-10 shrink-0 rounded-sm" sizes="40px" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{p.nome}</span>
                  <span className="block truncate text-xs text-mute">{p.roteirista} · {nomeDe(p.editora)}</span>
                </span>
                <span className="text-sm font-semibold tabular-nums">{moeda(precoFinal(p))}</span>
              </Link>
            </li>
          ))}
        </ul>
        {itens.length ? (
          <button type="button" onClick={() => buscar(q)} className="min-h-11 w-full border-t border-line px-4 text-left text-sm font-semibold text-blue-soft hover:bg-n4">
            Ver {todos.length === 1 ? "o resultado" : `os ${todos.length} resultados`} no catálogo
          </button>
        ) : (
          <p role="status" className="p-4 text-sm text-[#c4c4c4]">Nenhuma HQ encontrada para “{consulta}”. Confira a grafia ou tente o nome do personagem.</p>
        )}
      </div>
    </form>
  );
}
