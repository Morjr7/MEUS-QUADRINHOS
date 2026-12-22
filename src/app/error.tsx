"use client";
import { Vazio } from "@/components/ui/basicos";
export default function Erro({ reset }: { error: Error; reset: () => void }) { return <Vazio nivel="h1" titulo="Algo saiu do quadro" texto="Não conseguimos carregar esta página. Tente de novo; seu carrinho continua salvo."><button type="button" onClick={reset} className="btn">Tentar de novo</button></Vazio>; }
