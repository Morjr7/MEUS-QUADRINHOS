"use client";
import { Check, FlaskConical } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CamposEndereco, enderecoVazio, validarEndereco } from "@/components/ui/CamposEndereco";
import { Campo, Vazio } from "@/components/ui/basicos";
import { moeda, precoFinal } from "@/lib/catalogo";
import { cotarFrete, finalizarPedido, formasPagamento, type Frete } from "@/lib/integracoes";
import { esvaziar, useCarrinho, useConta, usePronto } from "@/lib/store";
import { emailValido, focarErro } from "@/lib/validar";
import { Resumo } from "./Resumo";

const etapas = ["Identificação", "Endereço", "Envio", "Pagamento", "Revisão"];

function Opcoes({ nome, valor, set, itens }: { nome: string; valor: string; set: (s: string) => void; itens: { id: string; nome: string; detalhe: string; fim?: string }[] }) {
  return <div className="space-y-3">{itens.map((o) => (
    <label key={o.id} className="flex min-h-16 cursor-pointer items-center gap-4 rounded-lg border border-[#444] bg-n2 p-4 hover:border-blue-soft has-checked:border-red has-checked:bg-red/10">
      <input type="radio" name={nome} checked={valor === o.id} onChange={() => set(o.id)} className="size-5 shrink-0 accent-red" />
      <span className="flex-1"><span className="block font-semibold">{o.nome}</span><span className="block text-sm text-[#c4c4c4]">{o.detalhe}</span></span>{o.fim && <strong className="tabular-nums">{o.fim}</strong>}
    </label>))}</div>;
}

export function Checkout() {
  const pronto = usePronto();
  return pronto ? <Fluxo /> : <div className="caixa py-12"><div role="status" className="pulsa h-96 rounded-xl bg-n3"><span className="sr-only">Carregando</span></div></div>;
}

function Fluxo() {
  const conta = useConta();
  const { itens, subtotal, descontos, total } = useCarrinho();
  const [etapa, setEtapa] = useState(0);
  const [quem, setQuem] = useState({ nome: conta?.nome ?? "", email: conta?.email ?? "", telefone: conta?.telefone ?? "" });
  const [end, setEnd] = useState(conta?.enderecos[0] ?? enderecoVazio);
  const [fretes, setFretes] = useState<Frete[]>([]);
  const [envio, setEnvio] = useState("");
  const [pag, setPag] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [numero, setNumero] = useState("");
  const [enviando, setEnviando] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);
  const frete = fretes.find((f) => f.id === envio);

  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    titulo.current?.focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }, [etapa, numero]);

  if (numero)
    return <div className="caixa py-14 text-center"><span className="mx-auto grid size-20 -skew-x-6 place-items-center bg-red"><Check size={44} aria-hidden /></span>
      <h2 ref={titulo} tabIndex={-1} className="titulo mt-6 text-5xl outline-none">Pedido de teste registrado</h2><p className="mt-4 text-lg">Número <strong>{numero}</strong></p>
      <p className="mx-auto mt-3 max-w-lg text-[#c4c4c4]">Esta é uma demonstração: nenhum valor foi cobrado, nenhum e-mail foi enviado e nenhum produto será entregue.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{conta && <Link href="/conta" className="btn">Ver meus pedidos</Link>}<Link href="/catalogo" className={conta ? "btn-linha" : "btn"}>Voltar ao catálogo</Link></div></div>;
  if (!itens.length) return <Vazio titulo="Nada para finalizar" texto="Adicione uma HQ ao carrinho para começar a compra."><Link href="/catalogo" className="btn">Explorar catálogo</Link></Vazio>;

  const avancar = async () => {
    let x: Record<string, string> = {};
    if (etapa === 0) {
      if (quem.nome.trim().split(/\s+/).length < 2) x.nome = "Informe nome e sobrenome.";
      if (!emailValido(quem.email)) x.email = "Digite um e-mail válido, como nome@exemplo.com.";
      if (quem.telefone.replace(/\D/g, "").length < 10) x.telefone = "Informe o telefone com DDD.";
    }
    if (etapa === 1) x = validarEndereco(end);
    if (etapa === 2 && !frete) x.opcao = "Escolha uma forma de envio.";
    if (etapa === 3 && !pag) x.opcao = "Escolha uma forma de pagamento.";
    setErros(x);
    if (Object.keys(x).length) return focarErro(x);
    if (etapa === 1) setFretes(await cotarFrete(end.cep));
    if (etapa < 4) return setEtapa(etapa + 1);
    setEnviando(true);
    const n = await finalizarPedido({
      email: quem.email.trim().toLowerCase(), endereco: end, subtotal, descontos, frete: frete!.valor, total: total + frete!.valor, envio: frete!.nome,
      pagamento: formasPagamento.find((f) => f.id === pag)!.nome, itens: itens.map(({ id, qtd, produto }) => ({ id, qtd, nome: produto.nome, preco: precoFinal(produto) })),
    });
    esvaziar();
    setNumero(n);
  };
  const revisar = (n: number, nome: string, conteudo: React.ReactNode) => <div className="flex justify-between gap-4 border-b border-line pb-4"><div className="min-w-0 break-words"><h3 className="font-semibold">{nome}</h3><div className="mt-1 text-sm text-[#c4c4c4]">{conteudo}</div></div><button type="button" onClick={() => setEtapa(n)} aria-label={`Alterar ${nome}`} className="link min-h-11 shrink-0 text-sm">Alterar</button></div>;

  return (
    <div className="caixa py-8">
      <p className="mb-8 flex items-center gap-3 rounded-lg border border-blue bg-blue/15 px-4 py-3 text-sm"><FlaskConical size={20} aria-hidden className="shrink-0 text-blue-soft" /> Ambiente de demonstração. Nenhum pagamento é processado; use dados de teste.</p>
      <ol aria-label="Etapas da compra" className="mb-8 grid grid-cols-5 gap-1.5 sm:gap-3">{etapas.map((e, i) => (
        <li key={e} aria-current={i === etapa ? "step" : undefined}><button type="button" disabled={i >= etapa} onClick={() => setEtapa(i)} className="w-full py-2 text-left disabled:cursor-default">
          <span className={`block h-1.5 -skew-x-12 ${i < etapa ? "bg-blue" : i === etapa ? "bg-red" : "bg-n6"}`} /><span className={`mt-2 block text-sm ${i === etapa ? "font-bold" : "text-mute"}`}>{i + 1}<span className="max-sm:sr-only">. {e}</span></span></button></li>))}</ol>
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
        <form noValidate onSubmit={(e) => { e.preventDefault(); void avancar(); }} className="painel min-w-0 p-5 sm:p-7">
          <h2 ref={titulo} tabIndex={-1} className="titulo mb-6 text-4xl outline-none">{etapas[etapa]}</h2>
          {etapa === 0 && <div className="grid gap-4 sm:grid-cols-2">
            <Campo rotulo="Nome completo" name="nome" autoComplete="name" value={quem.nome} onChange={(e) => setQuem({ ...quem, nome: e.target.value })} erro={erros.nome} className="sm:col-span-2" />
            <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" value={quem.email} onChange={(e) => setQuem({ ...quem, email: e.target.value })} erro={erros.email} />
            <Campo rotulo="Telefone com DDD" name="telefone" type="tel" autoComplete="tel" value={quem.telefone} onChange={(e) => setQuem({ ...quem, telefone: e.target.value })} erro={erros.telefone} />
            {!conta && <p className="text-sm text-[#c4c4c4] sm:col-span-2">Já tem conta? <Link href="/conta?voltar=/checkout" className="link">Entre para preencher mais rápido</Link>.</p>}</div>}
          {etapa === 1 && <CamposEndereco e={end} set={setEnd} erros={erros} />}
          {etapa === 2 && <Opcoes nome="envio" valor={envio} set={setEnvio} itens={fretes.map((f) => ({ id: f.id, nome: f.nome, detalhe: `${f.prazo} (demonstração)`, fim: moeda(f.valor) }))} />}
          {etapa === 3 && <Opcoes nome="pag" valor={pag} set={setPag} itens={formasPagamento} />}
          {etapa === 4 && <div className="space-y-4">
            {revisar(0, "Identificação", <>{quem.nome}<br />{quem.email}<br />{quem.telefone}</>)}
            {revisar(1, "Endereço", <>{end.rua}, {end.numero}{end.complemento && `, ${end.complemento}`}<br />{end.bairro}, {end.cidade}/{end.uf}<br />CEP {end.cep}</>)}
            {revisar(2, "Envio", <>{frete?.nome}, {frete?.prazo}</>)}{revisar(3, "Pagamento", formasPagamento.find((f) => f.id === pag)?.nome)}</div>}
          {erros.opcao && <p role="alert" className="mt-4 text-sm text-red-soft">{erros.opcao}</p>}
          <div className="mt-7 flex flex-wrap gap-3"><button disabled={enviando} className="btn min-h-13 px-8 text-base">{etapa === 4 ? "Confirmar pedido de teste" : "Continuar"}</button>
            {etapa > 0 ? <button type="button" onClick={() => setEtapa(etapa - 1)} className="btn-linha min-h-13">Voltar</button> : <Link href="/carrinho" className="btn-linha min-h-13">Voltar ao carrinho</Link>}</div>
        </form>
        <aside aria-label="Resumo do pedido" className="painel p-6 lg:sticky lg:top-40"><h2 className="titulo mb-4 text-3xl">Seu pedido</h2>
          <ul className="mb-5 max-h-64 space-y-3 overflow-y-auto border-b border-line pb-5 text-sm">{itens.map(({ id, qtd, produto: p }) => <li key={id} className="flex justify-between gap-4"><span>{qtd}x {p.nome}</span><span className="shrink-0 tabular-nums">{moeda(precoFinal(p) * qtd)}</span></li>)}</ul><Resumo frete={frete?.valor} /></aside>
      </div>
    </div>
  );
}
