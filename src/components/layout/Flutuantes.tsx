"use client";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const CHAVE = "mq:aviso-dados";

/** Voltar ao topo, WhatsApp (se configurado) e aviso sobre dados guardados no navegador. */
export function Flutuantes() {
  const path = usePathname();
  // Em telas com formulário o aviso cobriria os campos.
  const formulario = ["/checkout", "/carrinho", "/conta", "/pedido", "/rastrear", "/contato"].includes(path);
  const base = path.startsWith("/produto/") ? "bottom-[calc(9rem+env(safe-area-inset-bottom))]" : "bottom-[calc(5rem+env(safe-area-inset-bottom))]";
  const [longe, setLonge] = useState(false);
  const [aviso, setAviso] = useState(false);
  useEffect(() => {
    const f = () => setLonge(scrollY > 900);
    f();
    addEventListener("scroll", f, { passive: true });
    let t: ReturnType<typeof setTimeout> | undefined;
    try { if (!localStorage.getItem(CHAVE)) t = setTimeout(() => setAviso(true), 1800); } catch { /* sem armazenamento, sem aviso */ }
    return () => { removeEventListener("scroll", f); clearTimeout(t); };
  }, []);
  const fechar = () => { setAviso(false); try { localStorage.setItem(CHAVE, "1"); } catch { /* idem */ } };
  return (
    <>
      <div className={`fixed right-3 ${base} z-20 flex flex-col gap-3 lg:right-5 lg:bottom-5`}>
        {longe && <button type="button" onClick={() => scrollTo({ top: 0 })} aria-label="Voltar ao topo" className="aviso grid size-12 place-items-center rounded-full border border-blue bg-ink/90 transition-colors hover:bg-blue"><ArrowUp aria-hidden /></button>}
        {site.whatsapp && <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" aria-label="Falar com a loja no WhatsApp" className="grid size-13 place-items-center rounded-full bg-[#128c4b] transition-colors hover:bg-[#0e6f3b]"><MessageCircle aria-hidden /></a>}
      </div>
      {aviso && !formulario && (
        <div role="region" aria-label="Aviso de privacidade" className={`aviso fixed inset-x-3 ${base} z-30 flex items-center gap-2 rounded-xl border border-line bg-n2 py-1.5 pr-1.5 pl-4 text-[13px] shadow-2xl shadow-black sm:right-auto sm:max-w-md lg:bottom-4 lg:left-4`}>
          <p className="flex-1 leading-snug text-[#d6d6d6]">Guardamos carrinho e favoritos só neste navegador. <Link href="/ajuda/privacidade" className="link">Saiba mais</Link></p>
          <button type="button" onClick={fechar} aria-label="Fechar aviso de privacidade" className="grid size-11 shrink-0 place-items-center text-mute hover:text-white"><X size={18} aria-hidden /></button>
        </div>
      )}
    </>
  );
}
