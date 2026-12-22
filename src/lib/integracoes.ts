/**
 * Pontos de integração. Hoje tudo é demonstração: nenhuma cobrança é feita e nada é enviado.
 * Substitua cada função por uma chamada ao seu backend (rota em src/app/api) quando contratar os serviços.
 */
import { registrarPedido, type Pedido } from "./store";

export interface Frete { id: string; nome: string; prazo: string; valor: number }

/** TODO integração: cotação real (Correios, Melhor Envio etc.) a partir do CEP e do peso. */
export async function cotarFrete(_cep: string): Promise<Frete[]> {
  return [
    { id: "economico", nome: "Econômico", prazo: "6 a 10 dias úteis", valor: 14.9 },
    { id: "expresso", nome: "Expresso", prazo: "2 a 4 dias úteis", valor: 27.9 },
  ];
}

export const formasPagamento = [
  { id: "pix", nome: "Pix", detalhe: "O QR Code virá do gateway de pagamento." },
  { id: "cartao", nome: "Cartão de crédito", detalhe: "Os dados do cartão serão digitados no ambiente seguro do gateway, nunca nesta página." },
  { id: "boleto", nome: "Boleto", detalhe: "O boleto será emitido pelo gateway." },
];

/** TODO integração: criar a cobrança no gateway (servidor) antes de registrar o pedido. */
export async function finalizarPedido(p: Omit<Pedido, "numero" | "data" | "conta" | "status">) {
  return registrarPedido(p);
}
