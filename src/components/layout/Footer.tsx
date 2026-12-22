import { FlaskConical, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formasPagamento } from "@/lib/integracoes";
import { site } from "@/lib/site";
import { Newsletter } from "./Newsletter";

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
      <div className="caixa grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.9fr_1.5fr]">
        <div>
          <Image src="/brand/logo.webp" alt="Meus Quadrinhos" width={1080} height={354} sizes="256px" className="h-auto w-64" />
          <p className="mt-4 max-w-xs text-sm text-[#c4c4c4]">Uma loja feita para quem lê a página inteira, inclusive os cantos do quadro.</p>
          {site.social.length > 0 && <ul className="mt-4 flex flex-wrap gap-3">{site.social.map((s) => <li key={s.url}><a href={s.url} className="btn-linha">{s.label}</a></li>)}</ul>}
        </div>
        <Lista titulo="Institucional" itens={[["/sobre", "Sobre nós"], ["/contato", "Contato"], ["/ajuda/perguntas-frequentes", "Perguntas frequentes"], ["/noticias", "Notícias"]]} />
        <Lista titulo="Atendimento" itens={[["/ajuda/entrega", "Entrega"], ["/ajuda/trocas-e-devolucoes", "Trocas e devoluções"], ["/ajuda/privacidade", "Política de privacidade"], ["/conta", "Meus pedidos"]]} />
        <div className="space-y-6">
          <Newsletter />
          <div>
            <h2 className="titulo mb-3 text-2xl">Pagamento</h2>
            <ul className="flex flex-wrap gap-2">{formasPagamento.map((f) => <li key={f.id} className="rounded-md border border-line bg-ink px-3 py-1.5 text-sm">{f.nome}</li>)}</ul>
            <p className="mt-3 flex gap-2 text-sm text-[#c4c4c4]"><ShieldCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-blue-soft" /> Dados de pagamento nunca são digitados nem guardados neste site.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-line bg-ink">
        <div className="caixa flex flex-wrap justify-between gap-x-8 gap-y-3 py-5 text-xs text-mute">
          <p>© {new Date().getFullYear()} Meus Quadrinhos. Títulos e personagens pertencem aos seus respectivos detentores.</p>
          {site.demo && <p className="flex items-center gap-2"><FlaskConical size={15} aria-hidden /> Loja em demonstração: preços, estoque e notas são fictícios.</p>}
        </div>
      </div>
    </footer>
  );
}
