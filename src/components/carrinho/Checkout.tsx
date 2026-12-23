"use client";
import { Barcode, ChevronDown, CreditCard, FlaskConical, LockKeyhole, QrCode } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Capa } from "@/components/arte/Capa";
import { CamposEndereco, enderecoVazio, validarEndereco } from "@/components/ui/CamposEndereco";
import { Campo, Vazio } from "@/components/ui/basicos";
import { moeda, precoFinal } from "@/lib/catalogo";
import { calcular, formasPagamento, fretes, parcelas, validarItens, type Pagamento } from "@/lib/comercial";
import { finalizarPedido } from "@/lib/integracoes";
import { site } from "@/lib/site";
import { cupomAtivo, esvaziar, guardarRascunho, lerRascunho, useCarrinho, useConta, usePronto } from "@/lib/store";
import { emailValido, focarErro, mascaraTelefone, telefoneValido } from "@/lib/validar";
import { CampoCupom, Linhas } from "./Resumo";

const etapas = ["Identificação", "Endereço", "Envio", "Pagamento", "Revisão"];

function Opcoes({ nome, valor, set, itens }: { nome: string; valor: string; set: (s: string) => void; itens: { id: string; nome: string; detalhe: string; fim?: string; icone?: React.ReactNode }[] }) {
  return <div className="space-y-3">{itens.map((o) => (
    <label key={o.id} className="flex min-h-16 cursor-pointer items-center gap-4 rounded-lg border border-[#444] bg-n2 p-4 hover:border-blue-soft has-checked:border-red has-checked:bg-red/10">
      <input type="radio" name={nome} checked={valor === o.id} onChange={() => set(o.id)} className="size-5 shrink-0 accent-red" />
      {o.icone}<span className="flex-1"><span className="block font-semibold">{o.nome}</span><span className="block text-sm text-[#c4c4c4]">{o.detalhe}</span></span>{o.fim && <strong className="tabular-nums">{o.fim}</strong>}
    </label>))}</div>;
}

export function Checkout() {
  const pronto = usePronto();
  return pronto ? <Fluxo /> : <div className="caixa py-12"><div role="status" className="pulsa h-96 rounded-xl bg-n3"><span className="sr-only">Carregando</span></div></div>;
}

interface Rascunho { etapa: number; quem: { nome: string; email: string; telefone: string }; end: typeof enderecoVazio; envio: string; pag: Pagamento | ""; vezes: number }

function Fluxo() {
  const conta = useConta();
  const router = useRouter();
  const { itens } = useCarrinho();
  const cupom = cupomAtivo.use();
  const [r0] = useState(() => lerRascunho<Rascunho>());
  const [etapa, setEtapa] = useState(() => Math.min(4, Math.max(0, Number(r0.etapa) || 0)));
  const [quem, setQuem] = useState({ nome: r0.quem?.nome || conta?.nome || "", email: r0.quem?.email || conta?.email || "", telefone: r0.quem?.telefone || mascaraTelefone(conta?.telefone ?? "") });
  const [end, setEnd] = useState(r0.end?.cep ? { ...enderecoVazio, ...r0.end } : (conta?.enderecos[0] ?? enderecoVazio));
  const [envio, setEnvio] = useState(r0.envio ?? "");
  const [pag, setPag] = useState<Pagamento | "">(r0.pag ?? "");
  const [vezes, setVezes] = useState(r0.vezes ?? 1);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);
  const frete = fretes.find((f) => f.id === envio);

  const concluido = useRef(false);
  useEffect(() => {
    if (!concluido.current) guardarRascunho({ etapa, quem, end, envio, pag, vezes } satisfies Rascunho);
  }, [etapa, quem, end, envio, pag, vezes]);
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    titulo.current?.focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }, [etapa]);
  const t = calcular(itens, { cupom, envio, pagamento: pag });
  const maxVezes = parcelas(t.total);
  const n = Math.min(vezes, maxVezes);

  if (enviando) return <div role="status" className="caixa grid min-h-96 place-items-center py-12 text-center"><p className="titulo pulsa text-4xl">Registrando seu pedido...</p></div>;
  if (!itens.length) return <Vazio titulo="Nada para finalizar" texto="Adicione uma HQ ao carrinho para começar a compra."><Link href="/catalogo" className="btn">Explorar catálogo</Link></Vazio>;

  const avancar = async () => {
    let x: Record<string, string> = {};
    if (etapa === 0) {
      if (quem.nome.trim().split(/\s+/).length < 2) x.nome = "Informe nome e sobrenome.";
      if (!emailValido(quem.email)) x.email = "Digite um e-mail válido, como nome@exemplo.com.";
      if (!telefoneValido(quem.telefone)) x.telefone = "Informe o telefone com DDD.";
    }
    if (etapa === 1) x = validarEndereco(end);
    if (etapa === 2 && !frete) x.opcao = "Escolha uma forma de envio.";
    if (etapa === 3 && !pag) x.opcao = "Escolha uma forma de pagamento.";
    setErros(x);
    if (Object.keys(x).length) return focarErro(x);
    if (etapa < 4) return setEtapa(etapa + 1);
    const indisponivel = validarItens(itens.map(({ id, qtd }) => ({ id, qtd })));
    if (indisponivel) return setErros({ opcao: `${indisponivel} Ajuste o carrinho para continuar.` });
    setEnviando(true);
    const r = await finalizarPedido({ ...quem, email: quem.email.trim().toLowerCase(), endereco: end, cupom, envio, pagamento: pag as Pagamento, parcelas: pag === "cartao" ? n : 1, itens: itens.map(({ id, qtd }) => ({ id, qtd })) });
    if (r.erro) { setEnviando(false); return setErros({ opcao: r.erro }); }
    concluido.current = true;
    guardarRascunho(null);
    router.push(`/pedido?n=${r.numero}`);
    esvaziar();
    cupomAtivo.set(() => null);
    if (r.link) location.assign(r.link);
  };
  const revisar = (n: number, nome: string, conteudo: React.ReactNode) => <div className="flex justify-between gap-4 border-b border-line pb-4"><div className="min-w-0 break-words"><h3 className="font-semibold">{nome}</h3><div className="mt-1 text-sm text-[#c4c4c4]">{conteudo}</div></div><button type="button" onClick={() => setEtapa(n)} aria-label={`Alterar ${nome}`} className="link min-h-11 shrink-0 text-sm">Alterar</button></div>;

  const pedido = (
    <><ul className="mb-5 max-h-64 space-y-3 overflow-y-auto border-b border-line pb-5 text-sm" tabIndex={0} aria-label="Itens do pedido">{itens.map(({ id, qtd, produto: p }) => <li key={id} className="flex gap-3"><span className="w-11 shrink-0"><Capa produto={p} className="w-full rounded-sm" sizes="44px" /></span><span className="min-w-0 flex-1">{p.nome}<span className="block text-mute">{qtd} un.</span></span><span className="shrink-0 tabular-nums">{moeda(precoFinal(p) * qtd)}</span></li>)}</ul><div className="mb-5"><CampoCupom t={t} /></div><Linhas t={t} cupom={cupom} /></>
  );

  return (
    <div className="caixa py-8">
      {site.demo && <p className="mb-8 flex items-center gap-3 rounded-lg border border-blue bg-blue/15 px-4 py-3 text-sm"><FlaskConical size={20} aria-hidden className="shrink-0 text-blue-soft" /> Ambiente de demonstração. Nenhum pagamento é processado; use dados de teste.</p>}
      <p className="mb-2 text-sm text-mute sm:hidden">Etapa {etapa + 1} de 5: <strong className="text-white">{etapas[etapa]}</strong></p>
      <ol aria-label="Etapas da compra" className="mb-6 sm:mb-8 grid grid-cols-5 gap-1.5 sm:gap-3">{etapas.map((e, i) => (
        <li key={e} aria-current={i === etapa ? "step" : undefined}><button type="button" disabled={i >= etapa} onClick={() => setEtapa(i)} className="min-h-11 w-full py-2 text-left disabled:cursor-default">
          <span className={`block h-1.5 -skew-x-12 ${i < etapa ? "bg-blue" : i === etapa ? "bg-red" : "bg-n6"}`} /><span className={`mt-2 block text-sm ${i === etapa ? "font-bold" : "text-mute"}`}>{i + 1}<span className="max-sm:sr-only">. {e}</span></span></button></li>))}</ol>
      <details className="expande painel group mb-5 px-5 lg:hidden"><summary className="flex min-h-14 items-center gap-2 font-semibold">Resumo do pedido <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" /><strong className="ml-auto tabular-nums">{moeda(t.total)}</strong></summary><div className="border-t border-line py-5">{pedido}</div></details>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[1fr_24rem]">
        <form noValidate onSubmit={(e) => { e.preventDefault(); void avancar(); }} className="painel min-w-0 p-5 sm:p-7">
          <h2 ref={titulo} tabIndex={-1} className="titulo mb-6 text-4xl outline-none">{etapas[etapa]}</h2>
          {etapa === 0 && <div className="grid gap-4 sm:grid-cols-2">
            <Campo rotulo="Nome completo" name="nome" autoComplete="name" value={quem.nome} onChange={(e) => setQuem({ ...quem, nome: e.target.value })} erro={erros.nome} className="sm:col-span-2" />
            <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" value={quem.email} onChange={(e) => setQuem({ ...quem, email: e.target.value })} erro={erros.email} />
            <Campo rotulo="Telefone com DDD" name="telefone" type="tel" autoComplete="tel" value={quem.telefone} onChange={(e) => setQuem({ ...quem, telefone: mascaraTelefone(e.target.value) })} erro={erros.telefone} />
            {!conta && <p className="text-sm text-[#c4c4c4] sm:col-span-2">Já tem conta? <Link href="/conta?voltar=/checkout" className="link">Entre para preencher mais rápido</Link>.</p>}</div>}
          {etapa === 1 && <CamposEndereco e={end} set={setEnd} erros={erros} />}
          {etapa === 2 && <Opcoes nome="envio" valor={envio} set={setEnvio} itens={fretes.map((f) => { const v = calcular(itens, { cupom, envio: f.id }).frete; return { id: f.id, nome: f.nome, detalhe: f.prazo, fim: v ? moeda(v) : "Grátis" }; })} />}
          {etapa === 3 && <><Opcoes nome="pag" valor={pag} set={(x) => setPag(x as Pagamento)} itens={formasPagamento.map((f) => { const I = { pix: QrCode, cartao: CreditCard, boleto: Barcode }[f.id]; return { ...f, fim: moeda(calcular(itens, { cupom, envio, pagamento: f.id }).total), icone: <I size={26} aria-hidden className="shrink-0 text-blue-soft" /> }; })} />
            {pag === "cartao" && <div className="mt-5"><label htmlFor="vezes" className="mb-1.5 block text-sm font-medium">Parcelas</label><select id="vezes" value={n} onChange={(e) => setVezes(Number(e.target.value))} className="campo max-w-sm">{Array.from({ length: maxVezes }, (_, i) => i + 1).map((x) => <option key={x} value={x}>{x}x de {moeda(t.total / x)} sem juros</option>)}</select></div>}
            <p className="mt-5 flex gap-2 text-sm text-[#c4c4c4]"><LockKeyhole size={17} aria-hidden className="mt-0.5 shrink-0 text-blue-soft" />O pagamento acontece depois da revisão, no ambiente seguro do provedor. Não pedimos dados de cartão aqui.</p></>}
          {etapa === 4 && <div className="space-y-4">
            {revisar(0, "Identificação", <>{quem.nome}<br />{quem.email}<br />{quem.telefone}</>)}
            {revisar(1, "Endereço", <>{end.rua}, {end.numero}{end.complemento && `, ${end.complemento}`}<br />{end.bairro}, {end.cidade}/{end.uf}<br />CEP {end.cep}</>)}
            {revisar(2, "Envio", <>{frete?.nome}, {frete?.prazo}</>)}{revisar(3, "Pagamento", <>{formasPagamento.find((f) => f.id === pag)?.nome}{pag === "cartao" && <>, {n}x de {moeda(t.total / n)}</>}</>)}
            <p className="text-sm text-[#c4c4c4]">Ao confirmar, você concorda com os <Link href="/ajuda/termos-de-uso" className="link">termos de uso</Link> e a <Link href="/ajuda/privacidade" className="link">política de privacidade</Link>.</p></div>}
          {erros.opcao && <p role="alert" className="mt-4 text-sm text-red-soft">{erros.opcao}</p>}
          <div className="mt-7 flex flex-wrap gap-3"><button disabled={enviando} className="btn min-h-13 px-8 text-base">{etapa === 4 ? site.demo ? "Confirmar pedido de teste" : "Confirmar e pagar" : "Continuar"}</button>
            {etapa > 0 ? <button type="button" onClick={() => setEtapa(etapa - 1)} className="btn-linha min-h-13">Voltar</button> : <Link href="/carrinho" className="btn-linha min-h-13">Voltar ao carrinho</Link>}</div>
        </form>
        <aside aria-label="Resumo do pedido" className="painel hidden p-6 lg:block lg:sticky lg:top-40"><h2 className="titulo mb-4 text-3xl">Seu pedido</h2>{pedido}</aside>
      </div>
    </div>
  );
}
