import Image from "next/image";
import type { Produto, Tinta } from "@/lib/types";
import { Motivo, type Cores } from "./Motivo";
import { SeloMQ } from "./SeloMQ";

const V = "#e62429", A = "#0476bc", P = "#0b0b0b", B = "#efe9dc";

export const tintas: Record<Tinta, Cores & { titulo: string; ponto: string }> = {
  vermelho: { fundo: V, forma: "#a3121a", destaque: B, tinta: P, titulo: B, ponto: "preto" },
  azul: { fundo: A, forma: "#045688", destaque: B, tinta: P, titulo: B, ponto: "preto" },
  preto: { fundo: P, forma: "#2c2c2c", destaque: V, tinta: "#000", titulo: B, ponto: "vermelho" },
  papel: { fundo: B, forma: "#cfc6b3", destaque: V, tinta: P, titulo: P, ponto: "preto" },
  duo: { fundo: "#062a42", forma: A, destaque: V, tinta: P, titulo: B, ponto: "azul" },
  noite: { fundo: P, forma: "#0a4468", destaque: B, tinta: "#000", titulo: B, ponto: "azul" },
};

function quebrar(texto: string, max: number) {
  const linhas: string[] = [];
  for (const palavra of texto.split(" ")) {
    const ult = linhas.at(-1);
    if (ult !== undefined && `${ult} ${palavra}`.length <= max) linhas[linhas.length - 1] = `${ult} ${palavra}`;
    else linhas.push(palavra);
  }
  return linhas;
}

type Props = { produto: Produto; className?: string; sizes?: string; prioridade?: boolean };

/** Imagem licenciada quando existir; senão, arte ilustrativa original. */
export function Capa({ produto: p, className = "", sizes = "(max-width: 640px) 45vw, 300px", prioridade }: Props) {
  if (p.imagens?.[0])
    return (
      <span className={`relative block aspect-2/3 overflow-hidden ${className}`}>
        <Image src={p.imagens[0]} alt={`Capa de ${p.nome}`} fill sizes={sizes} className="object-cover" priority={prioridade} />
      </span>
    );
  const t = tintas[p.arte.tinta];
  const [principal, ...resto] = p.nome.split(": ");
  const sub = resto.join(": ");
  const linhas = quebrar(principal, principal.length > 16 ? 12 : 10);
  const maior = Math.max(...linhas.map((l) => l.length));
  const corpo = Math.min(66, Math.round(268 / (maior * 0.47)), Math.round(150 / linhas.length));
  const fimTitulo = 26 + linhas.length * corpo * 0.86;
  return (
    <svg viewBox="0 0 300 450" className={`block aspect-2/3 ${className}`} role="img" aria-label={`Capa ilustrativa de ${p.nome}`}>
      <rect width="300" height="450" fill={t.fundo} />
      <g transform={`translate(0 ${Math.max(0, fimTitulo - 120) * 0.35})`}><Motivo nome={p.arte.motivo} c={t} /></g>
      <path d="M0 0H300V60L0 220Z" fill={`url(#pt-${t.ponto})`} opacity=".22" />
      <path d="M0 450V330L300 450Z" fill="url(#pt-preto)" opacity=".4" />
      <g fontFamily="var(--font-display)" fontWeight="800" fontStyle="italic" style={{ textTransform: "uppercase" }}>
        {linhas.map((l, i) => (
          <text key={i} x="16" y={18 + corpo * 0.8 + i * corpo * 0.86} fontSize={corpo} fill={t.titulo} stroke={t.fundo} strokeWidth="7" strokeLinejoin="round" paintOrder="stroke">{l}</text>
        ))}
        {sub && (() => {
          const s = Math.min(22, 250 / (sub.length * 0.46));
          const w = Math.min(276, sub.length * s * 0.46 + 24);
          return (
            <g transform={`translate(12 ${fimTitulo + 2})`}>
              <path d={`M4 0H${w}L${w - 6} 28H0Z`} fill={p.arte.tinta === "preto" ? V : P} />
              <text x="12" y={14 + s * 0.35} fontSize={s} fill="#fff">{sub}</text>
            </g>
          );
        })()}
      </g>
    </svg>
  );
}

export function CapaVazia({ className = "" }: { className?: string }) {
  return (
    <span className={`grid aspect-2/3 place-items-center bg-n3 text-n5 ${className}`}>
      <SeloMQ className="w-3/4" />
    </span>
  );
}
