"use client";
import { Link2, MessageCircle, Share2 } from "lucide-react";
import { avisar, usePronto } from "@/lib/store";

export function Compartilhar({ titulo, url }: { titulo: string; url: string }) {
  const nativo = usePronto() && "share" in navigator;
  return (
    <div role="group" aria-label="Compartilhar" className="mt-5 flex flex-wrap gap-2">
      {nativo && <button type="button" onClick={() => void navigator.share({ title: titulo, url }).catch(() => {})} className="btn-linha"><Share2 size={17} aria-hidden /> Compartilhar</button>}
      <a href={`https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}`} target="_blank" rel="noopener noreferrer" className="btn-linha"><MessageCircle size={17} aria-hidden /> WhatsApp</a>
      <button type="button" onClick={() => { const falha = () => avisar({ texto: "Não deu para copiar", detalhe: "Copie o endereço na barra do navegador." }); if (!navigator.clipboard) return falha(); navigator.clipboard.writeText(url).then(() => avisar({ texto: "Link copiado" }), falha); }} className="btn-linha"><Link2 size={17} aria-hidden /> Copiar link</button>
    </div>
  );
}
