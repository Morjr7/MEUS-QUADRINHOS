import { estouro } from "./tracos";

/** Explosão "MQ" usada em carregamento, vazios e imagens ausentes. */
export function SeloMQ({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 220" className={className} aria-hidden="true">
      <path d={estouro(150, 110, 146, 84, 14, 0.72)} fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" />
      <text x="146" y="140" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontStyle="italic" fontSize="88" fill="currentColor">MQ</text>
    </svg>
  );
}
