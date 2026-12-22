"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Campo } from "@/components/ui/basicos";
import { pedidos } from "@/lib/store";
export function Rastrear() {
  const router = useRouter();
  const [erro, setErro] = useState("");
  return (
    <form noValidate className="painel mx-auto max-w-lg space-y-4 p-5 sm:p-8" onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      const n = String(d.get("numero")).trim().toUpperCase(), m = String(d.get("email")).trim().toLowerCase();
      const p = pedidos.get().find((x) => x.numero === n && x.email === m);
      if (p) router.push(`/pedido?n=${p.numero}`);
      else setErro("Não achamos esse pedido neste navegador. Confira o número e o e-mail usados na compra.");
    }}>
      <Campo rotulo="Número do pedido" name="numero" placeholder="Ex.: DEMO-1A2B3C4D" autoComplete="off" /><Campo rotulo="E-mail da compra" name="email" type="email" autoComplete="email" />
      {erro && <p role="alert" className="text-sm text-red-soft">{erro}</p>}<button className="btn min-h-13 w-full text-base">Ver pedido</button>
    </form>
  );
}
