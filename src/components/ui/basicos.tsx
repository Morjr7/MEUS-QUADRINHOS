import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import { SeloMQ } from "@/components/arte/SeloMQ";
import { FaixaCidade } from "@/components/arte/Cenas";

export function Estrelas({ nota, total, className = "" }: { nota: number; total?: number; className?: string }) {
  if (!nota) return <p className={`text-xs text-mute ${className}`}>Ainda sem avaliações</p>;
  return (
    <p className={`flex items-center gap-1.5 text-xs text-mute ${className}`}>
      <span className="sr-only">Nota {nota.toLocaleString("pt-BR")} de 5{total !== undefined && `, ${total} avaliações`}</span>
      <span className="relative inline-flex text-[#4a4a4a]" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
        <span className="absolute inset-0 flex overflow-hidden text-red" style={{ width: `${nota * 20}%` }}>
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} className="shrink-0" />)}
        </span>
      </span>
      {total !== undefined && <span aria-hidden="true">({total})</span>}
    </p>
  );
}

export function CabecaSecao({ titulo, sub, href, acao }: { titulo: string; sub?: string; href?: string; acao?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <h2 className="titulo text-4xl sm:text-5xl">{titulo}</h2>
        {sub && <p className="mt-2 text-[#c4c4c4]">{sub}</p>}
      </div>
      {href && (
        <Link href={href} className="group flex min-h-11 items-center gap-1 text-sm font-semibold text-blue-soft hover:text-white">
          {acao} <ChevronRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

/** Banner das páginas internas. */
export function BannerPagina({ titulo, sub, lema }: { titulo: string; sub?: string; lema?: [string, string] }) {
  return (
    <div className="relative isolate overflow-hidden border-b border-red bg-ink">
      <div className="absolute inset-0 -z-10">
        <FaixaCidade />
        <div className="reticula absolute inset-y-0 left-0 w-72 text-red-deep" />
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-ink via-25% to-transparent to-75%" />
      </div>
      <div className="caixa flex min-h-36 items-center justify-between gap-8 py-7">
        <div className="flex gap-4 sm:gap-5">
          <span aria-hidden="true" className="flex -skew-x-12 gap-1.5 py-1"><i className="w-1.5 bg-red" /><i className="w-1.5 bg-red" /></span>
          <div>
            <h1 className="titulo text-5xl sm:text-6xl lg:text-7xl">{titulo}</h1>
            {sub && <p className="mt-2 max-w-xl text-[#d6d6d6]">{sub}</p>}
          </div>
        </div>
        {lema && (
          <p className="titulo hidden shrink-0 -rotate-6 text-right text-4xl lg:block" aria-hidden="true">
            {lema[0]}<br /><span className="text-red [paint-order:stroke] [-webkit-text-stroke:6px_#000]">{lema[1]}</span>
          </p>
        )}
      </div>
    </div>
  );
}

export function Vazio({ titulo, texto, children, nivel: H = "h2" }: { titulo: string; texto: string; children?: React.ReactNode; nivel?: "h1" | "h2" }) {
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center">
      <SeloMQ className="w-48 text-n6" />
      <H className="titulo mt-6 text-4xl sm:text-5xl">{titulo}</H>
      <p className="mt-3 max-w-md text-[#c4c4c4]">{texto}</p>
      {children && <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}

export function GradeCarregando({ n = 8 }: { n?: number }) {
  return (
    <div role="status" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4">
      <span className="sr-only">Carregando produtos</span>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="pulsa overflow-hidden rounded-xl border border-line bg-n2">
          <div className="grid aspect-2/3 place-items-center bg-n3 text-n5"><SeloMQ className="w-3/4" /></div>
          <div className="space-y-3 p-4"><div className="h-4 w-4/5 bg-n6" /><div className="h-4 w-3/5 bg-n6" /><div className="h-10 rounded-lg bg-n6" /></div>
        </div>
      ))}
    </div>
  );
}

export function Migalhas({ itens }: { itens: { nome: string; href?: string }[] }) {
  return (
    <nav aria-label="Você está em" className="caixa pt-5 text-sm text-mute">
      <ol className="flex flex-wrap items-center gap-1.5">
        {itens.map((i, n) => (
          <li key={i.nome} className="flex items-center gap-1.5">
            {n > 0 && <ChevronRight size={14} aria-hidden />}
            {i.href ? <Link href={i.href} className="hover:text-white hover:underline">{i.nome}</Link> : <span aria-current="page" className="text-white">{i.nome}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Campo({ rotulo, erro, dica, className = "", ...p }: { rotulo: string; erro?: string; dica?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = p.id ?? p.name!;
  const desc = erro ? `${id}-erro` : dica ? `${id}-dica` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{rotulo}</label>
      <input {...p} id={id} className="campo" aria-invalid={!!erro || undefined} aria-describedby={desc} />
      {erro ? <p id={desc} className="mt-1.5 text-sm text-red-soft">{erro}</p> : dica && <p id={desc} className="mt-1.5 text-xs text-mute">{dica}</p>}
    </div>
  );
}
