import type { Totais } from "./comercial";
import { ufDoCep } from "./validar";
import { registrarPedido, type Endereco, type Pedido } from "./store";

async function postar<T>(url: string, corpo: unknown): Promise<T & { erro?: string }> {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
    return await r.json();
  } catch {
    return { erro: "Sem conexão com a loja. Confira a internet e tente de novo." } as T & { erro?: string };
  }
}

export interface NovoPedido {
  itens: { id: number; qtd: number }[]; cupom: string | null; envio: string; pagamento: Pedido["pagamento"];
  nome: string; email: string; telefone: string; endereco: Endereco; parcelas: number;
}
/** O servidor confere tudo e devolve os valores oficiais; o navegador guarda uma cópia para consulta. */
export async function finalizarPedido(p: NovoPedido) {
  const r = await postar<{ numero: string; totais: Totais; cupom: string | null; itens: Pedido["itens"]; link: string | null }>("/api/pedidos", p);
  if (r.erro || !r.numero) return { erro: r.erro ?? "A loja não respondeu como esperado. Tente de novo." };
  registrarPedido({ numero: r.numero, email: p.email, nome: p.nome, itens: r.itens, totais: r.totais, cupom: r.cupom, envio: p.envio, pagamento: p.pagamento, parcelas: p.parcelas, endereco: p.endereco, ...(r.link && { link: r.link }) });
  return { numero: r.numero, link: r.link };
}

/** Rua, bairro, cidade e estado pelo CEP. Sem resposta do serviço, preenche ao menos o estado. */
export async function enderecoPorCep(cep: string): Promise<Partial<Endereco> | null> {
  const uf = ufDoCep(cep);
  try {
    const r = await fetch(`/api/cep/${cep.replace(/\D/g, "")}`);
    if (r.ok) return Object.fromEntries(Object.entries(await r.json()).filter(([, v]) => v));
  } catch {}
  return uf ? { uf } : null;
}

/** Situação do pagamento no provedor; null quando não há o que consultar. */
export async function consultarPagamento(numero: string): Promise<{ status?: "aguardando" | "pago" | "cancelado" | null; recusado?: boolean } | null> {
  try {
    const r = await fetch(`/api/pedidos/status?n=${encodeURIComponent(numero)}`);
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

export const enviarMensagem = (corpo: Record<string, string>) => postar<{ enviado?: boolean }>("/api/contato", corpo);
