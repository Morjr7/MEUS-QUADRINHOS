import { Barcode, CreditCard, FlaskConical, LockKeyhole, QrCode, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formasPagamento } from "@/lib/comercial";
import { site } from "@/lib/site";
import { Newsletter } from "./Newsletter";

const icones = { pix: QrCode, cartao: CreditCard, boleto: Barcode };

function Lista({ titulo, itens }: { titulo: string; itens: [string, string][] }) {
  return (
    <div>
      <h2 className="titulo mb-3 text-2xl">{titulo}</h2>
      <ul>{itens.map(([href, nome]) => <li key={href}><Link href={href} className="inline-flex min-h-10 items-center text-sm text-[#c4c4c4] hover:text-white hover:underline">{nome}</Link></li>)}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t-2 border-red bg-n1">
      <div aria-hidden="true" className="reticula absolute inset-y-0 right-0 -z-10 w-80 -scale-x-100 text-blue opacity-25" />
      <div className="caixa grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-3 xl:grid-cols-[1.5fr_.8fr_.9fr_1.1fr_1.7fr]">
        <div className="col-span-2 md:col-span-3 xl:col-span-1">
          <Image src="/brand/logo.webp" alt="Meus Quadrinhos" width={1080} height={354} sizes="256px" className="h-auto w-64" />
          <p className="mt-4 max-w-xs text-sm text-[#c4c4c4]">Uma loja feita para quem lê a página inteira, inclusive os cantos do quadro.</p>
          {site.social.length > 0 && <ul className="mt-4 flex flex-wrap gap-3">{site.social.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="btn-linha">{s.label}</a></li>)}</ul>}
        </div>
        <Lista titulo="Explorar" itens={[["/catalogo", "Catálogo"], ["/personagens", "Personagens"], ["/editoras", "Editoras"], ["/catalogo?oferta=1", "Ofertas"], ["/comparar", "Comparar HQs"], ["/noticias", "Notícias"]]} />
        <Lista titulo="Atendimento" itens={[["/ajuda", "Central de ajuda"], ["/rastrear", "Rastrear pedido"], ["/ajuda/como-comprar", "Como comprar"], ["/ajuda/pagamento", "Pagamento"], ["/ajuda/entrega", "Entrega"], ["/contato", "Contato"]]} />
        <Lista titulo="Institucional" itens={[["/sobre", "Sobre nós"], ["/ajuda/perguntas-frequentes", "Perguntas frequentes"], ["/ajuda/trocas-e-devolucoes", "Trocas e devoluções"], ["/ajuda/termos-de-uso", "Termos de uso"], ["/ajuda/privacidade", "Política de privacidade"]]} />
        <div className="col-span-2 space-y-7 md:col-span-3 xl:col-span-1">
          <Newsletter />
          <div>
            <h2 className="titulo mb-3 text-2xl">Pagamento</h2>
            <ul className="flex flex-wrap gap-2">{formasPagamento.map((f) => { const I = icones[f.id]; return <li key={f.id} className="flex items-center gap-2 rounded-md border border-line bg-ink px-3 py-2 text-sm font-semibold"><I size={18} aria-hidden className="text-blue-soft" /> {f.nome}</li>; })}</ul>
          </div>
          <div>
            <h2 className="titulo mb-3 text-2xl">Segurança</h2>
            <ul className="space-y-2 text-sm text-[#c4c4c4]">
              <li className="flex gap-2"><ShieldCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-blue-soft" /> Número de cartão nunca é pedido nem guardado neste site.</li>
              <li className="flex gap-2"><LockKeyhole size={18} aria-hidden className="mt-0.5 shrink-0 text-blue-soft" /> Preços e descontos são conferidos no servidor em cada pedido.</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line bg-ink">
        <div className="caixa flex flex-wrap justify-between gap-x-8 gap-y-3 py-5 text-xs text-mute">
          <p>© {new Date().getFullYear()} Meus Quadrinhos. Títulos e personagens pertencem aos seus respectivos detentores.</p>
          {site.demo && <p className="flex items-center gap-2"><FlaskConical size={15} aria-hidden className="shrink-0" /> Loja em demonstração: preços, estoque e notas são fictícios.</p>}
        </div>
      </div>
    </footer>
  );
}
