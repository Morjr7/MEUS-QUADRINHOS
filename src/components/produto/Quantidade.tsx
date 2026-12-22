import { Minus, Plus } from "lucide-react";
export function Quantidade({ valor, max, mudar, nome }: { valor: number; max: number; mudar: (n: number) => void; nome: string }) {
  const b = "grid size-11 place-items-center transition-colors not-disabled:hover:bg-n5 disabled:opacity-35 disabled:cursor-not-allowed";
  return (
    <div role="group" aria-label={`Quantidade de ${nome}`} className="inline-flex items-center overflow-hidden rounded-lg border border-[#555] bg-n2">
      <button type="button" aria-label="Diminuir" disabled={valor <= 1} onClick={() => mudar(valor - 1)} className={b}><Minus size={16} aria-hidden /></button>
      <span aria-live="polite" className="w-9 text-center font-semibold tabular-nums">{valor}</span>
      <button type="button" aria-label="Aumentar" disabled={valor >= max} onClick={() => mudar(valor + 1)} className={b}><Plus size={16} aria-hidden /></button>
    </div>
  );
}
