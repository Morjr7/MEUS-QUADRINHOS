"use client";
import { MessageCircle, Share2 } from "lucide-react";
import { avisar } from "@/lib/store";

export function Compartilhar({ nome }: { nome: string }) {
  const url = () => location.origin + location.pathname;
  const enviar = async () => {
    const dados = { title: nome, text: `Olha esta HQ: ${nome}`, url: url() };
    if (typeof navigator.share === "function") {
      try { await navigator.share(dados); return; } catch (e) { if ((e as Error).name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(url());
      avisar({ texto: "Link copiado", detalhe: nome });
    } catch {
      avisar({ texto: "Não deu para copiar", detalhe: "Copie o endereço na barra do navegador." });
    }
  };
  const item = "flex min-h-11 items-center gap-2 text-sm text-[#c4c4c4] hover:text-white";
  return (
    <>
      <button type="button" onClick={enviar} className={item}><Share2 size={16} aria-hidden /> Compartilhar</button>
      <a href={`https://wa.me/?text=${encodeURIComponent(`Olha esta HQ: ${nome}`)}`} target="_blank" rel="noopener noreferrer" className={item}
        onClick={(e) => { e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(`Olha esta HQ: ${nome} ${url()}`)}`; }}>
        <MessageCircle size={16} aria-hidden /> WhatsApp<span className="sr-only"> (abre em nova aba)</span>
      </a>
    </>
  );
}
