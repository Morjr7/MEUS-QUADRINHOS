import type { Totais } from "./comercial";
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
  if (r.erro) return { erro: r.erro };
  registrarPedido({ numero: r.numero, email: p.email, nome: p.nome, itens: r.itens, totais: r.totais, cupom: r.cupom, envio: p.envio, pagamento: p.pagamento, parcelas: p.parcelas, endereco: p.endereco });
  return { numero: r.numero, link: r.link };
}

export const enviarMensagem = (corpo: Record<string, string>) => postar<{ enviado?: boolean }>("/api/contato", corpo);
