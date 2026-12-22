export interface Ajuda { titulo: string; sub: string; itens: [string, string][] }
export const ajuda: Record<string, Ajuda> = {
  "perguntas-frequentes": { titulo: "Perguntas frequentes", sub: "Respostas rápidas sobre a loja.", itens: [
    ["Já posso comprar de verdade?", "Ainda não. A loja está em demonstração: preços e estoque são fictícios, e o pedido de teste não gera cobrança nem entrega."],
    ["As capas são das edições reais?", "Não. São ilustrações criadas para a demonstração. As capas oficiais entram quando houver autorização das editoras."],
    ["Preciso ter conta para comprar?", "Não. A conta serve para guardar endereços, acompanhar pedidos e escrever avaliações."],
    ["Meu carrinho some se eu fechar a página?", "Não. Carrinho e favoritos ficam guardados neste navegador."]] },
  entrega: { titulo: "Entrega", sub: "Como o envio vai funcionar.", itens: [
    ["Quais são as formas de envio?", "A demonstração mostra envio econômico e expresso, com valores e prazos de exemplo. A cotação real depende da integração com uma transportadora."],
    ["Como funciona a pré-venda?", "Você reserva o título antes da chegada ao estoque. A loja informará a data de envio de cada lançamento."]] },
  "trocas-e-devolucoes": { titulo: "Trocas e devoluções", sub: "Texto provisório, a ser revisado antes da abertura da loja.", itens: [
    ["Posso desistir da compra?", "Em compras pela internet, o Código de Defesa do Consumidor garante 7 dias, contados do recebimento, para desistir."],
    ["Como peço uma troca?", "Os canais e o passo a passo serão publicados aqui quando o atendimento estiver ativo."]] },
  privacidade: { titulo: "Política de privacidade", sub: "Texto provisório, a ser revisado por um profissional antes da abertura da loja.", itens: [
    ["Quais dados este site guarda?", "Carrinho, favoritos, conta, endereços, avaliações e pedidos de teste ficam no armazenamento local do seu navegador. Nesta versão, nada disso é enviado a um servidor."],
    ["Como apago meus dados?", "Em Minha conta, abra Configurações e escolha Excluir conta. Limpar os dados do site no navegador apaga todo o resto."],
    ["O site guarda dados de cartão?", "Não. Nenhuma página pede número de cartão. No futuro, isso acontecerá no ambiente do gateway de pagamento."]] },
};
