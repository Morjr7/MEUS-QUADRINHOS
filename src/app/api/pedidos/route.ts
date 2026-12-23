import { randomBytes } from "node:crypto";
import { after } from "next/server";
import { buscarPorId, moeda, precoFinal } from "@/lib/catalogo";
import { acharCupom, calcular, formasPagamento, fretes, validarItens } from "@/lib/comercial";
import { enviarEmail } from "@/lib/email";
import { muitasTentativas, passouDoLimite } from "@/lib/limite";
import { site } from "@/lib/site";
import { cepValido, emailValido, telefoneValido, ufs } from "@/lib/validar";

const erro = (mensagem: string, status = 400) => Response.json({ erro: mensagem }, { status });
const texto = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Fecha o pedido. Preço, desconto e frete são sempre recalculados aqui: o valor enviado pelo navegador é ignorado.
 * Com MERCADOPAGO_ACCESS_TOKEN e site.demo = false, cria a cobrança no Checkout Pro e devolve o link de pagamento.
 */
export async function POST(req: Request) {
  if (passouDoLimite(req, "pedidos", 60)) return muitasTentativas();
  let b: Record<string, unknown>;
  try {
    const bruto = await req.text();
    if (bruto.length > 20_000) return erro("Pedido grande demais.", 413);
    b = JSON.parse(bruto);
  } catch {
    return erro("Pedido inválido.");
  }
  if (!b || typeof b !== "object" || !Array.isArray(b.itens) || b.itens.length > 60) return erro("Pedido inválido.");
  const itens = b.itens.map((i) => ({ id: Number(i?.id), qtd: Number(i?.qtd) }));
  const problema = validarItens(itens);
  if (problema) return erro(problema, 409);

  const nome = texto(b.nome), email = texto(b.email).toLowerCase(), telefone = texto(b.telefone, 30);
  const e = (b.endereco ?? {}) as Record<string, unknown>;
  const endereco = {
    cep: texto(e.cep, 9), rua: texto(e.rua), numero: texto(e.numero, 20), complemento: texto(e.complemento),
    bairro: texto(e.bairro), cidade: texto(e.cidade), uf: texto(e.uf, 2),
  };
  if (!nome || !emailValido(email) || !telefoneValido(telefone)) return erro("Confira seus dados de identificação.");
  if (!cepValido(endereco.cep) || !endereco.rua || !endereco.numero || !endereco.bairro || !endereco.cidade || !ufs.includes(endereco.uf)) return erro("Confira o endereço de entrega.");
  const envio = fretes.find((f) => f.id === b.envio);
  const pagamento = formasPagamento.find((f) => f.id === b.pagamento);
  if (!envio || !pagamento) return erro("Escolha o envio e o pagamento.");

  const pedido = acharCupom(texto(b.cupom, 30));
  const produtos = itens.reduce((s, i) => s + precoFinal(buscarPorId(i.id)!) * i.qtd, 0);
  const cupom = pedido && produtos >= pedido.minimo ? pedido.codigo : null;
  const totais = calcular(itens, { cupom, envio: envio.id, pagamento: pagamento.id });
  const numero = `${site.demo ? "DEMO" : "MQ"}-${randomBytes(4).toString("hex").toUpperCase()}`;
  const resposta = {
    numero, totais, cupom,
    itens: itens.map((i) => { const p = buscarPorId(i.id)!; return { id: p.id, nome: p.nome, qtd: i.qtd, preco: precoFinal(p) }; }),
  };
  if (site.demo) return Response.json({ ...resposta, link: null });

  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token) return erro("O pagamento ainda não foi configurado. Nenhuma cobrança foi feita.", 503);
  const quantidade = itens.reduce((s, i) => s + i.qtd, 0);
  try {
    const r = await fetch(`${process.env.MERCADOPAGO_API ?? "https://api.mercadopago.com"}/checkout/preferences`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "X-Idempotency-Key": numero },
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        // Um único item com o valor líquido, para que os descontos batam ao centavo.
        items: [{ id: numero, title: `Pedido ${numero} (${quantidade} ${quantidade > 1 ? "itens" : "item"})`, quantity: 1, currency_id: "BRL", unit_price: Math.round((totais.total - (totais.frete ?? 0)) * 100) / 100 }],
        shipments: { mode: "not_specified", cost: totais.frete ?? 0 },
        payer: { name: nome, email },
        payment_methods: {
          installments: 6,
          excluded_payment_types: { pix: ["credit_card", "debit_card", "ticket"], cartao: ["ticket", "bank_transfer"], boleto: ["credit_card", "debit_card", "bank_transfer"] }[pagamento.id].map((id) => ({ id })),
        },
        external_reference: numero,
        metadata: { itens: resposta.itens.map((i) => `${i.qtd}x ${i.nome}`).join("; "), envio: envio.nome, telefone, endereco: JSON.stringify(endereco), cupom },
        back_urls: Object.fromEntries(["success", "pending", "failure"].map((k) => [k, `${site.url}/pedido?n=${numero}`])),
        auto_return: "approved",
      }),
    });
    const d = (await r.json()) as { init_point?: string };
    if (!r.ok || !d.init_point) throw new Error(`Mercado Pago respondeu ${r.status}`);
    // A loja recebe os dados para separar e enviar. O pagamento precisa ser conferido no Mercado Pago antes do envio.
    after(() => enviarEmail({
      assunto: `Novo pedido ${numero}: ${moeda(totais.total)}`, responderPara: email,
      texto: [`Pedido ${numero}`, "Situação: aguardando pagamento. Confira no Mercado Pago antes de enviar.", "",
        ...resposta.itens.map((i) => `${i.qtd}x ${i.nome} (${moeda(i.preco)} cada)`), "",
        `Total: ${moeda(totais.total)}`, `Pagamento: ${pagamento.nome}`, `Envio: ${envio.nome}`, `Cupom: ${cupom ?? "nenhum"}`, "",
        nome, email, telefone, `${endereco.rua}, ${endereco.numero}${endereco.complemento && `, ${endereco.complemento}`}`,
        `${endereco.bairro}, ${endereco.cidade}/${endereco.uf}`, `CEP ${endereco.cep}`].join("\n"),
    }));
    return Response.json({ ...resposta, link: d.init_point });
  } catch (x) {
    console.error("Falha ao criar cobrança", numero, x instanceof Error ? x.message : x);
    return erro("Não conseguimos abrir o pagamento agora. Nenhuma cobrança foi feita; tente de novo em instantes.", 502);
  }
}
