"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ListaFavoritos } from "@/components/produto/ListaFavoritos";
import { CamposEndereco, enderecoVazio, validarEndereco } from "@/components/ui/CamposEndereco";
import { Campo } from "@/components/ui/basicos";
import { moeda } from "@/lib/catalogo";
import { atualizarConta, avisar, cadastrar, comprarDeNovo, entrar, excluirConta, pedidos, sair, trocarSenha, useConta, usePronto, type Conta as TConta, type Pedido } from "@/lib/store";
import { nomesStatus } from "@/components/pedido/PaginaPedido";
import { emailValido, focarErro, mascaraTelefone, telefoneValido } from "@/lib/validar";

export function Conta() {
  const pronto = usePronto();
  const conta = useConta();
  if (!pronto) return <div role="status" className="pulsa h-96 rounded-xl bg-n3"><span className="sr-only">Carregando conta</span></div>;
  return conta ? <Painel conta={conta} /> : <Acesso />;
}

function Acesso() {
  const [novo, setNovo] = useState(false);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [geral, setGeral] = useState("");
  const [indo, setIndo] = useState(false);
  const router = useRouter();
  const voltar = useSearchParams().get("voltar");
  const aba = (on: boolean) => `titulo min-h-12 flex-1 border-b-3 text-2xl transition-colors ${on ? "border-red" : "border-line text-mute hover:text-white"}`;
  return (
    <div className="painel mx-auto max-w-lg p-5 sm:p-8">
      <div className="mb-6 flex" role="group" aria-label="Acesso"><button type="button" aria-pressed={!novo} onClick={() => { setNovo(false); setErros({}); setGeral(""); }} className={aba(!novo)}>Entrar</button><button type="button" aria-pressed={novo} onClick={() => { setNovo(true); setErros({}); setGeral(""); }} className={aba(novo)}>Criar conta</button></div>
      <p className="mb-5 rounded-lg border border-blue bg-blue/15 p-3 text-sm">Conta de demonstração, guardada só neste navegador. Não use uma senha que você usa em outros sites.</p>
      <form key={String(novo)} noValidate className="space-y-4" onSubmit={async (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        const x: Record<string, string> = {};
        if (novo && d.nome.trim().split(/\s+/).length < 2) x.nome = "Informe nome e sobrenome.";
        if (!emailValido(d.email)) x.email = "Digite um e-mail válido, como nome@exemplo.com.";
        if (novo ? d.senha.length < 8 : !d.senha) x.senha = novo ? "Use pelo menos 8 caracteres." : "Digite sua senha.";
        if (novo && d.senha !== d.senha2) x.senha2 = "As senhas não são iguais.";
        setErros(x); setGeral("");
        if (Object.keys(x).length) return focarErro(x);
        setIndo(true);
        const erro = await (novo ? cadastrar(d.nome, d.email, d.senha) : entrar(d.email, d.senha)).catch(() => "Este navegador só permite contas em endereços seguros (https ou localhost).");
        setIndo(false);
        if (erro) return setGeral(erro);
        // Aceita apenas caminhos internos.
        if (voltar && /^\/(?![/\\])/.test(voltar)) router.push(voltar);
      }}>
        {novo && <Campo rotulo="Nome completo" name="nome" autoComplete="name" erro={erros.nome} />}
        <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" erro={erros.email} />
        <Campo rotulo="Senha" name="senha" type="password" autoComplete={novo ? "new-password" : "current-password"} erro={erros.senha} dica={novo ? "Pelo menos 8 caracteres." : undefined} />
        {novo && <Campo rotulo="Repita a senha" name="senha2" type="password" autoComplete="new-password" erro={erros.senha2} />}
        {geral && <p role="alert" className="text-sm text-red-soft">{geral}</p>}
        <button disabled={indo} className="btn min-h-13 w-full text-base">{indo ? "Aguarde..." : novo ? "Criar conta" : "Entrar"}</button>
      </form>
    </div>
  );
}

function CartaoPedido({ p }: { p: Pedido }) {
  return (
    <li className="painel p-5"><div className="flex flex-wrap justify-between gap-3"><div><h3 className="font-semibold">{p.numero}</h3><p className="text-sm text-mute">{new Date(p.data).toLocaleDateString("pt-BR")}</p></div><p className={`text-sm font-semibold ${p.status === "cancelado" ? "text-mute" : "text-blue-soft"}`}>{nomesStatus[p.status]}</p></div>
      <ul className="my-4 space-y-1 text-sm text-[#d0d0d0]">{p.itens.map((i) => <li key={i.id}>{i.qtd}x {i.nome}</li>)}</ul>
      <div className="flex flex-wrap items-center justify-between gap-3"><strong>{moeda(p.totais.total)}</strong><div className="flex gap-2"><button type="button" onClick={() => comprarDeNovo(p)} className="btn-linha">Comprar de novo</button><Link href={`/pedido?n=${p.numero}`} className="btn">{p.status === "aguardando" ? "Pagar" : "Acompanhar"}</Link></div></div></li>
  );
}

const abas = ["Dados pessoais", "Pedidos em andamento", "Histórico de compras", "Endereços", "Favoritos", "Configurações"] as const;

function Painel({ conta }: { conta: TConta }) {
  const [aba, setAba] = useState<(typeof abas)[number]>("Dados pessoais");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [end, setEnd] = useState<typeof enderecoVazio | null>(null);
  const [excluir, setExcluir] = useState(false);
  const meus = pedidos.use().filter((p) => p.conta === conta.email);
  const lista = aba === "Pedidos em andamento" ? meus.filter((p) => !["entregue", "cancelado"].includes(p.status)) : meus;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      <nav aria-label="Área do cliente" className="painel p-2"><ul className="flex gap-1 overflow-x-auto lg:block">{abas.map((a) => <li key={a} className="shrink-0"><button type="button" aria-current={a === aba ? "true" : undefined} onClick={() => setAba(a)} className={`min-h-11 w-full rounded-lg px-4 text-left text-sm font-semibold whitespace-nowrap ${a === aba ? "bg-red" : "hover:bg-n4"}`}>{a}</button></li>)}</ul></nav>
      <section aria-labelledby="aba-t">
        <h2 id="aba-t" className="titulo mb-6 text-4xl">{aba}</h2>
        {aba === "Dados pessoais" && <form noValidate className="painel max-w-xl space-y-4 p-5 sm:p-6" onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget); const nome = String(d.get("nome")).trim();
          if (nome.split(/\s+/).length < 2) { const x = { nome: "Informe nome e sobrenome." }; setErros(x); return focarErro(x); }
          const telefone = String(d.get("telefone")).trim();
          if (telefone && !telefoneValido(telefone)) { const x = { telefone: "Informe o telefone com DDD." }; setErros(x); return focarErro(x); }
          setErros({}); atualizarConta({ nome, telefone }); avisar({ texto: "Dados salvos" });
        }}><Campo rotulo="Nome completo" name="nome" defaultValue={conta.nome} autoComplete="name" erro={erros.nome} /><Campo rotulo="Telefone" name="telefone" type="tel" defaultValue={mascaraTelefone(conta.telefone)} onInput={(e) => { e.currentTarget.value = mascaraTelefone(e.currentTarget.value); }} erro={erros.telefone} autoComplete="tel" /><Campo rotulo="E-mail" name="email" value={conta.email} readOnly dica="O e-mail identifica a conta e não pode ser alterado." /><button className="btn">Salvar dados</button></form>}
        {(aba === "Pedidos em andamento" || aba === "Histórico de compras") && (lista.length ? <ul className="space-y-4">{lista.map((p) => <CartaoPedido key={p.numero} p={p} />)}</ul> : <p className="text-[#c4c4c4]">Nenhum pedido por aqui. <Link href="/catalogo" className="link">Explore o catálogo</Link>.</p>)}
        {aba === "Endereços" && <div className="space-y-4">
          {conta.enderecos.map((e, i) => <div key={i} className="painel flex items-center justify-between gap-4 p-5"><p className="text-sm">{e.rua}, {e.numero}{e.complemento && `, ${e.complemento}`}<br />{e.bairro}, {e.cidade}/{e.uf}<br />CEP {e.cep}</p><button type="button" onClick={() => atualizarConta({ enderecos: conta.enderecos.filter((_, n) => n !== i) })} aria-label={`Remover endereço ${e.rua}`} className="link min-h-11 text-sm">Remover</button></div>)}
          {end ? <form noValidate className="painel p-5 sm:p-6" onSubmit={(e) => { e.preventDefault(); const x = validarEndereco(end); setErros(x); if (Object.keys(x).length) return focarErro(x); atualizarConta({ enderecos: [...conta.enderecos, end] }); setEnd(null); avisar({ texto: "Endereço salvo" }); }}><CamposEndereco e={end} set={setEnd} erros={erros} /><div className="mt-5 flex gap-3"><button className="btn">Salvar endereço</button><button type="button" onClick={() => { setEnd(null); setErros({}); }} className="btn-linha">Cancelar</button></div></form>
            : <button type="button" onClick={() => setEnd(enderecoVazio)} className="btn">Adicionar endereço</button>}</div>}
        {aba === "Favoritos" && <ListaFavoritos />}
        {aba === "Configurações" && <div className="painel max-w-xl space-y-6 p-5 sm:p-6"><div><h3 className="font-semibold">Sair deste navegador</h3><p className="mt-1 mb-3 text-sm text-[#c4c4c4]">Seus dados continuam guardados para a próxima vez.</p><button type="button" onClick={sair} className="btn-linha">Sair da conta</button></div>
          <TrocaSenha />
          <div className="border-t border-line pt-5"><h3 className="font-semibold">Excluir conta</h3><p className="mt-1 mb-3 text-sm text-[#c4c4c4]">Apaga seus dados, endereços e pedidos deste navegador. Não dá para desfazer.</p>{excluir ? <div className="flex flex-wrap gap-3"><button type="button" onClick={excluirConta} className="btn">Excluir definitivamente</button><button type="button" onClick={() => setExcluir(false)} className="btn-linha">Manter conta</button></div> : <button type="button" onClick={() => setExcluir(true)} className="btn-linha">Excluir conta</button>}</div></div>}
      </section>
    </div>
  );
}

function TrocaSenha() {
  const [erros, setErros] = useState<Record<string, string>>({});
  return (
    <form noValidate className="space-y-4 border-t border-line pt-5" onSubmit={async (e) => {
      e.preventDefault();
      const f = e.currentTarget, d = new FormData(f), nova = String(d.get("nova"));
      if (nova.length < 8) return setErros({ nova: "Use pelo menos 8 caracteres." });
      const erro = await trocarSenha(String(d.get("atual")), nova).catch(() => "Não foi possível trocar a senha neste navegador.");
      setErros(erro ? { atual: erro } : {});
      if (!erro) { f.reset(); avisar({ texto: "Senha alterada" }); }
    }}><h3 className="font-semibold">Trocar senha</h3><Campo rotulo="Senha atual" name="atual" type="password" autoComplete="current-password" erro={erros.atual} /><Campo rotulo="Nova senha" name="nova" type="password" autoComplete="new-password" erro={erros.nova} /><button className="btn-linha">Alterar senha</button></form>
  );
}
