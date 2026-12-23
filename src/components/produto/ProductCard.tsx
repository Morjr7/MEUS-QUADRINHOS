import Link from "next/link";
import { Capa } from "@/components/arte/Capa";
import { Estrelas } from "@/components/ui/basicos";
import { nomeDe } from "@/data/taxonomia";
import { desconto, disponibilidade, moeda, precoFinal } from "@/lib/catalogo";
import { regras } from "@/lib/comercial";
import type { Produto } from "@/lib/types";
import { BotaoCarrinho, FavoriteButton } from "./Acoes";
import { BotaoComparar } from "./Comparador";

export function Etiqueta({ produto: p }: { produto: Produto }) {
  const off = desconto(p);
  const [texto, cor] = p.preVenda ? ["Pré-venda", "bg-blue"] : off ? [`-${off}%`, "bg-red"] : p.maisVendido ? ["Mais vendido", "bg-ink"]
    : p.lancamento ? [p.ficticio ? "Lançamento" : "Novo", "bg-red"] : ["", ""];
  return texto ? <span className={`titulo inline-block -skew-x-6 border border-white/60 px-2 py-1.5 text-sm tracking-wide sm:px-2.5 sm:text-base ${cor}`}>{texto}</span> : null;
}

const cores = { disponivel: "text-blue-soft", ultimas: "text-red-soft", "pre-venda": "text-blue-soft", esgotado: "text-mute" };
export function Disponibilidade({ produto: p, className = "" }: { produto: Produto; className?: string }) {
  const d = disponibilidade(p);
  return <p className={`text-xs font-medium ${cores[d]} ${className}`}>{d === "ultimas" ? `Últimas ${p.estoque} unidades` : nomeDe(d)}</p>;
}

export function Preco({ produto: p, grande }: { produto: Produto; grande?: boolean }) {
  return (
    <p className="tabular-nums">
      <span className={`block text-mute line-through ${grande ? "text-base" : "h-4 text-xs"}`}>
        {p.precoPromocional && <><span className="sr-only">De </span>{moeda(p.preco)}</>}
      </span>
      <span className={`font-bold ${p.precoPromocional ? "text-red-soft" : ""} ${grande ? "text-4xl" : "text-lg sm:text-xl"}`}>{p.precoPromocional && <span className="sr-only">Por </span>}{moeda(precoFinal(p))}</span>
    </p>
  );
}

export function ProductCard({ produto: p, lista, nivel: H = "h3" }: { produto: Produto; lista?: boolean; nivel?: "h2" | "h3" }) {
  const href = `/produto/${p.slug}`;
  return (
    <article className={`group relative flex h-full overflow-hidden rounded-xl border border-[#3d3d3d] bg-n2 transition duration-200 hover:-translate-y-1 hover:border-blue-soft hover:shadow-xl hover:shadow-blue/15 ${lista ? "flex-row" : "flex-col"}`}>
      <div className={`relative overflow-hidden bg-n3 ${lista ? "w-28 shrink-0 sm:w-40" : ""}`}>
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          <Capa produto={p} className="w-full transition-transform duration-300 group-hover:scale-104" />
        </Link>
        <div className="pointer-events-none absolute bottom-3 left-2.5"><Etiqueta produto={p} /></div>
        {!lista && <FavoriteButton produto={p} className="absolute right-2 bottom-2" />}
      </div>
      <div className={`flex min-w-0 flex-1 p-3 sm:p-4 ${lista ? "flex-col justify-between gap-3 md:flex-row md:items-center md:gap-8" : "flex-col"}`}>
        <div className={lista ? "min-w-0 flex-1" : ""}>
          <p className="text-xs font-semibold text-blue-soft">{nomeDe(p.editora)}</p>
          <H className={`mt-1 leading-snug font-semibold ${lista ? "text-base sm:text-lg" : "line-clamp-2 min-h-[2.75em] text-sm sm:text-base"}`}>
            <Link href={href} className="hover:underline">{p.nome}</Link>
          </H>
          <p className="mt-1 truncate text-xs text-mute sm:text-sm">{p.roteirista}</p>
          <Estrelas nota={p.nota} total={p.nota ? p.avaliacoes : undefined} className="mt-2" />
          {lista && <p className="mt-3 line-clamp-2 max-w-2xl text-sm text-[#c4c4c4] max-sm:hidden">{p.descricao}</p>}
        </div>
        <div className={lista ? "shrink-0 md:w-48" : "mt-auto pt-2"}>
          <Preco produto={p} />
          <p className="mt-0.5 text-xs text-[#c4c4c4] tabular-nums">{moeda(precoFinal(p) * (1 - regras.descontoPix))} no Pix</p>
          <Disponibilidade produto={p} className="mt-1.5 mb-3" />
          <div className="flex gap-2">
            <BotaoCarrinho produto={p} className="flex-1" />
            {lista && <FavoriteButton produto={p} className="shrink-0" />}
          </div>
          <BotaoComparar produto={p} className="-mb-2 w-full justify-center" />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ produtos, lista, nivel }: { produtos: Produto[]; lista?: boolean; nivel?: "h2" | "h3" }) {
  return (
    <ul className={lista ? "space-y-4" : "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4"}>
      {produtos.map((p) => <li key={p.id}><ProductCard produto={p} lista={lista} nivel={nivel} /></li>)}
    </ul>
  );
}
