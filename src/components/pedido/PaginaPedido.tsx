"use client";
import { Barcode, Check, Copy, CreditCard, MapPin, PackageCheck, QrCode, RotateCcw, Truck, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Capa } from "@/components/arte/Capa";
import { Linhas } from "@/components/carrinho/Resumo";
import { Vazio } from "@/components/ui/basicos";
import { buscarPorId, moeda } from "@/lib/catalogo";
import { formasPagamento, fretes } from "@/lib/comercial";
import { consultarPagamento } from "@/lib/integracoes";
import { site } from "@/lib/site";
import { avisar, comprarDeNovo, mudarStatus, pedidos, usePronto, type Pedido, type StatusPedido } from "@/lib/store";

export const nomesStatus: Record<StatusPedido, string> = { aguardando: "Aguardando pagamento", pago: "Pagamento aprovado", separacao: "Em separação", enviado: "Enviado", entregue: "Entregue", cancelado: "Cancelado" };
const passos: { id: StatusPedido; icone: typeof Check }[] = [{ id: "aguardando", icone: CreditCard }, { id: "pago", icone: Check }, { id: "separacao", icone: PackageCheck }, { id: "enviado", icone: Truck }, { id: "entregue", icone: MapPin }];

export function PaginaPedido() {
  const pronto = usePronto();
  const n = useSearchParams().get("n");
  const p = pedidos.use().find((x) => x.numero === n);
  if (!pronto) return <div role="status" className="caixa py-12"><div className="pulsa h-96 rounded-xl bg-n3"><span className="sr-only">Carregando pedido</span></div></div>;
  if (!p) return <Vazio titulo="Pedido não encontrado" texto="Os pedidos ficam guardados no navegador em que foram feitos. Confira o número ou procure pelo rastreio."><Link href="/rastrear" className="btn">Rastrear pedido</Link></Vazio>;
  const atual = passos.findIndex((x) => x.id === p.status);
  const cancelado = p.status === "cancelado";
  return (
    <div className="caixa py-10">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-mute">Pedido feito em {new Date(p.data).toLocaleDateString("pt-BR")}</p><h2 className="titulo mt-2 text-4xl sm:text-5xl">{p.numero}</h2></div>
        <button type="button" onClick={() => comprarDeNovo(p)} className="btn-linha"><RotateCcw size={17} aria-hidden /> Comprar de novo</button></div>
      {cancelado ? <p className="mt-8 flex items-center gap-3 rounded-lg border border-red bg-red/15 p-4"><X aria-hidden /> Este pedido foi cancelado.</p> : (
        <ol aria-label="Andamento do pedido" className="mt-8 grid gap-y-4 sm:grid-cols-5">{passos.map(({ id, icone: I }, i) => (
          <li key={id} aria-current={i === atual ? "step" : undefined} className="relative flex items-center gap-4 sm:flex-col sm:text-center">
            {i > 0 && <span aria-hidden="true" className={`absolute top-6 right-1/2 hidden h-1 w-full sm:block ${i <= atual ? "bg-blue" : "bg-n6"}`} />}
            <span className={`relative grid size-12 shrink-0 place-items-center rounded-full border-2 ${i < atual ? "border-blue bg-blue" : i === atual ? "border-red bg-red" : "border-n6 bg-n2 text-mute"}`}><I size={21} aria-hidden /></span>
            <span className={`text-sm ${i === atual ? "font-bold" : i > atual ? "text-mute" : ""}`}>{nomesStatus[id]}</span>
          </li>))}</ol>)}
      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="space-y-8">
          {p.status === "aguardando" && <Pagar p={p} />}
          {site.demo && atual > 0 && atual < 4 && <div className="rounded-lg border border-blue bg-blue/15 p-4 text-sm"><p>Demonstração: avance o pedido para ver como o cliente acompanha a entrega.</p><button type="button" onClick={() => mudarStatus(p.numero, passos[atual + 1].id)} className="btn-linha mt-3">Avançar para “{nomesStatus[passos[atual + 1].id]}”</button></div>}
          <section><h3 className="titulo mb-3 text-3xl">Itens</h3><ul className="divide-y divide-line border-y border-line">{p.itens.map((i) => { const pr = buscarPorId(i.id); return (
            <li key={i.id} className="flex items-center gap-4 py-4">{pr && <Capa produto={pr} className="w-14 shrink-0 rounded-sm" sizes="56px" />}<div className="min-w-0 flex-1">{pr ? <Link href={`/produto/${pr.slug}`} className="font-semibold hover:underline">{i.nome}</Link> : i.nome}<p className="text-sm text-mute">{i.qtd} un. de {moeda(i.preco)}</p></div><strong className="tabular-nums">{moeda(i.preco * i.qtd)}</strong></li>); })}</ul></section>
        </div>
        <aside className="painel space-y-6 p-6"><h3 className="titulo text-3xl">Resumo</h3><Linhas t={p.totais} cupom={p.cupom} />
          <div className="border-t border-line pt-5 text-sm"><p className="font-semibold">Pagamento</p><p className="mt-1 text-[#c4c4c4]">{formasPagamento.find((f) => f.id === p.pagamento)?.nome}{p.parcelas > 1 && `, ${p.parcelas}x de ${moeda(p.totais.total / p.parcelas)}`}</p></div>
          <div className="text-sm"><p className="font-semibold">Entrega {fretes.find((f) => f.id === p.envio)?.nome.toLowerCase()}</p><p className="mt-1 break-words text-[#c4c4c4]">{p.nome}<br />{p.endereco.rua}, {p.endereco.numero}{p.endereco.complemento && `, ${p.endereco.complemento}`}<br />{p.endereco.bairro}, {p.endereco.cidade}/{p.endereco.uf}<br />CEP {p.endereco.cep}</p></div>
          {site.demo && p.status === "aguardando" && <button type="button" onClick={() => mudarStatus(p.numero, "cancelado")} className="link min-h-11 text-sm">Cancelar pedido</button>}
          <Link href="/contato" className="btn-linha w-full">Preciso de ajuda</Link></aside>
      </div>
    </div>
  );
}

/** Loja de verdade: consulta o provedor ao abrir, a cada 10 segundos e quando a pessoa volta para a aba. */
function PagarDeVerdade({ p }: { p: Pedido }) {
  const [recusado, setRecusado] = useState(false);
  const { numero } = p;
  useEffect(() => {
    let vivo = true, vezes = 0;
    const ver = async () => {
      if (document.hidden) return;
      const r = await consultarPagamento(numero);
      if (!vivo || !r?.status) return;
      setRecusado(!!r.recusado);
      if (r.status !== "aguardando") mudarStatus(numero, r.status);
    };
    void ver();
    const t = setInterval(() => { if (++vezes > 60) clearInterval(t); else void ver(); }, 10_000);
    document.addEventListener("visibilitychange", ver);
    return () => { vivo = false; clearInterval(t); document.removeEventListener("visibilitychange", ver); };
  }, [numero]);
  return (
    <section className="painel p-5"><h3 className="titulo text-3xl">Pagamento</h3>
      <p role="status" className="mt-3">{recusado ? "O pagamento foi recusado. Você pode tentar de novo ou usar outra forma." : "Aguardando a confirmação do pagamento. Esta página se atualiza sozinha."}</p>
      <p className="mt-2 text-sm text-[#c4c4c4]">O Pix costuma ser confirmado em instantes. O boleto pode levar até 2 dias úteis.</p>
      {p.link && <a href={p.link} className="btn mt-4">Ir para o pagamento</a>}</section>
  );
}

function Pagar({ p }: { p: Pedido }) {
  const [indo, setIndo] = useState(false);
  if (!site.demo) return <PagarDeVerdade p={p} />;
  const codigo = `DEMONSTRACAO-SEM-VALOR-${p.numero}`;
  const copiar = () => navigator.clipboard?.writeText(codigo).then(() => avisar({ texto: "Código copiado", detalhe: "É só um exemplo: não serve para pagar." }), () => avisar({ texto: "Não deu para copiar", detalhe: "Selecione o código e copie manualmente." }));
  const Icone = { pix: QrCode, cartao: CreditCard, boleto: Barcode }[p.pagamento];
  return (
    <section className="painel overflow-hidden">
      <h3 className="titulo flex items-center gap-3 border-b border-line bg-ink px-5 py-4 text-3xl"><Icone size={28} aria-hidden className="text-red" /> {{ pix: "Pague com Pix", cartao: "Pague com cartão", boleto: "Pague o boleto" }[p.pagamento]}</h3>
      <div className="p-5 sm:p-6">
        {p.pagamento === "cartao" ? (
          <div className="grid items-center gap-6 sm:grid-cols-2">
            <div className="relative aspect-[1.586] w-full max-w-sm overflow-hidden rounded-xl border border-white/20 bg-linear-to-br from-red to-[#5d0b0e] p-5"><div aria-hidden="true" className="reticula absolute inset-0 text-black opacity-25" /><div className="relative flex h-full flex-col justify-between"><p className="titulo text-2xl">Cartão de teste</p><p className="text-lg tracking-[.12em] tabular-nums">0000 0000 0000 0000</p><p className="flex justify-between text-sm"><span>CLIENTE DEMO</span><span>00/00</span></p></div></div>
            <div><p className="text-[#d0d0d0]">{p.parcelas}x de {moeda(p.totais.total / p.parcelas)}, total de <strong className="text-white">{moeda(p.totais.total)}</strong>.</p><p className="mt-3 text-sm text-[#c4c4c4]">Na loja de verdade, este botão abre a página segura do provedor para digitar o cartão.</p></div>
          </div>
        ) : (
          <div className="grid items-center gap-6 sm:grid-cols-[11rem_1fr]">
            <div className="grid aspect-square w-44 place-items-center rounded-lg border-2 border-dashed border-[#666] p-4 text-center text-sm text-[#c4c4c4]"><span><Icone size={52} aria-hidden className="mx-auto mb-2" />{p.pagamento === "pix" ? "O QR Code do provedor aparece aqui" : "O código de barras aparece aqui"}</span></div>
            <div className="min-w-0"><p>Valor: <strong className="text-2xl tabular-nums">{moeda(p.totais.total)}</strong></p><p className="mt-3 text-sm text-[#c4c4c4]">{p.pagamento === "pix" ? "Copie o código e cole no aplicativo do banco." : "Copie a linha digitável e pague no aplicativo do banco."}</p>
              <p className="mt-3 rounded-lg border border-line bg-ink p-3 text-sm break-all">{codigo}</p><button type="button" onClick={copiar} className="btn-linha mt-3"><Copy size={16} aria-hidden /> Copiar código</button></div>
          </div>
        )}
        <div className="mt-6 border-t border-line pt-5"><button type="button" disabled={indo} onClick={() => { setIndo(true); setTimeout(() => { mudarStatus(p.numero, "pago"); avisar({ texto: "Pagamento simulado", detalhe: "Nenhum valor foi cobrado." }); }, 1100); }} className="btn min-h-13 px-8 text-base">{indo ? "Processando..." : "Simular pagamento aprovado"}</button><p className="mt-3 text-sm text-mute">Loja em demonstração: nada é cobrado.</p></div>
      </div>
    </section>
  );
}
