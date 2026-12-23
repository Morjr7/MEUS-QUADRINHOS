"use client";
import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ajuda } from "@/data/ajuda";
import { normalizar } from "@/lib/catalogo";

const tudo = Object.entries(ajuda).flatMap(([slug, a]) => a.itens.map((i, n) => ({ slug, n, pagina: a.titulo, q: i.q, r: i.r[0], texto: normalizar([a.titulo, i.q, ...i.r, ...(i.passos ?? [])].join(" ")) })));

export function BuscaAjuda() {
  const [q, setQ] = useState("");
  // Uma resposta aberta por link (#item-3) pode estar recolhida.
  useEffect(() => {
    const abrir = () => { const el = document.getElementById(location.hash.slice(1)); if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView(); } };
    abrir();
    addEventListener("hashchange", abrir);
    return () => removeEventListener("hashchange", abrir);
  }, []);
  const termos = normalizar(q).split(" ").filter(Boolean);
  const achados = termos.length ? tudo.filter((x) => termos.every((t) => x.texto.includes(t))).slice(0, 8) : [];
  return (
    <form role="search" aria-label="Ajuda" onSubmit={(e) => e.preventDefault()} className="mb-10 max-w-3xl">
      <label htmlFor="busca-ajuda" className="mb-2 block font-semibold">O que você precisa saber?</label>
      <div className="relative"><Search size={20} aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2 text-blue-soft" /><input id="busca-ajuda" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex.: frete, cupom, troca" className="campo min-h-13 pl-12" /></div>
      <p role="status" className="mt-2 text-sm text-mute">{termos.length > 0 && (achados.length ? `${achados.length} ${achados.length > 1 ? "respostas encontradas" : "resposta encontrada"}` : "Nada encontrado. Tente outra palavra ou fale com a loja.")}</p>
      {achados.length > 0 && <ul className="painel mt-3 divide-y divide-line">{achados.map((x) => (
        <li key={x.slug + x.n}><Link href={`/ajuda/${x.slug}#item-${x.n + 1}`} onClick={() => { setQ(""); const el = document.getElementById(`item-${x.n + 1}`); if (el instanceof HTMLDetailsElement && location.pathname.endsWith(x.slug)) el.open = true; }} className="block px-4 py-3 hover:bg-n4"><span className="text-xs font-semibold text-blue-soft">{x.pagina}</span><span className="block font-semibold">{x.q}</span><span className="line-clamp-1 text-sm text-[#c4c4c4]">{x.r}</span></Link></li>))}</ul>}
    </form>
  );
}
