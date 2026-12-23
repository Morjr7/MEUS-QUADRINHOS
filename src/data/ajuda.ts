export interface ItemAjuda { q: string; r: string[]; passos?: string[]; link?: { href: string; nome: string } }
export interface Ajuda { titulo: string; sub: string; icone: "duvidas" | "comprar" | "pagamento" | "entrega" | "trocas" | "termos" | "privacidade"; provisorio?: boolean; itens: ItemAjuda[] }

export const ajuda: Record<string, Ajuda> = {
  "como-comprar": { titulo: "Como comprar", sub: "Do catálogo à confirmação, em poucos passos.", icone: "comprar", itens: [
    { q: "Encontre a sua HQ", r: ["Pesquise por título, personagem, autor ou editora na barra do topo. No catálogo, combine os filtros para chegar mais rápido."], link: { href: "/catalogo", nome: "Abrir o catálogo" } },
    { q: "Em dúvida entre dois títulos?", r: ["Toque em Comparar nos cards para ver até 4 HQs lado a lado: preço, formato, autores e história. O coração guarda a HQ nos favoritos."], link: { href: "/comparar", nome: "Ver a comparação" } },
    { q: "Revise o carrinho", r: ["Ajuste as quantidades e aplique o cupom antes de seguir. O carrinho mostra quanto falta para o frete econômico grátis."], link: { href: "/carrinho", nome: "Ir para o carrinho" } },
    { q: "Finalize a compra", r: ["São cinco etapas curtas. Você não precisa ter conta."], passos: ["Informe nome, e-mail e telefone.", "Preencha o endereço de entrega.", "Escolha o envio econômico ou expresso.", "Escolha Pix, cartão ou boleto.", "Confira tudo e confirme."] },
    { q: "Acompanhe o pedido", r: ["Guarde o número que aparece ao final. Com ele e o e-mail da compra, você consulta o andamento no mesmo navegador."], link: { href: "/rastrear", nome: "Rastrear pedido" } }] },
  "perguntas-frequentes": { titulo: "Perguntas frequentes", sub: "Respostas rápidas sobre a loja.", icone: "duvidas", itens: [
    { q: "Já posso comprar de verdade?", r: ["Ainda não. A loja está em demonstração: preços e estoque são fictícios, e o pedido de teste não gera cobrança nem entrega."] },
    { q: "As capas são das edições reais?", r: ["Não. São ilustrações feitas para a loja. A capa da edição impressa é diferente."] },
    { q: "Preciso ter conta para comprar?", r: ["Não. A conta serve para guardar endereços, reunir seus pedidos e escrever avaliações."], link: { href: "/conta", nome: "Criar conta" } },
    { q: "Como uso um cupom?", r: ["Digite o código no carrinho ou na finalização da compra e toque em Aplicar. O cupom HEROI10 dá 10% de desconto nos produtos. Só um cupom vale por pedido."] },
    { q: "A partir de quanto o frete é grátis?", r: ["Em compras a partir de R$ 199 em produtos, o envio econômico sai de graça. O expresso continua com o valor normal."], link: { href: "/ajuda/entrega", nome: "Ver entrega" } },
    { q: "Tem desconto no Pix?", r: ["Sim, 5% sobre o valor dos produtos, já com o cupom aplicado. O desconto aparece no resumo quando você escolhe Pix."], link: { href: "/ajuda/pagamento", nome: "Ver formas de pagamento" } },
    { q: "Meu carrinho some se eu fechar a página?", r: ["Não. Carrinho, favoritos e comparação ficam guardados neste navegador."] },
    { q: "Como acompanho meu pedido?", r: ["Use o número do pedido e o e-mail da compra na página de rastreio, no mesmo navegador em que você comprou."], link: { href: "/rastrear", nome: "Rastrear pedido" } },
    { q: "Posso cancelar um pedido?", r: ["Sim. Enquanto o pagamento não for feito, há um botão para cancelar na página do pedido."] },
    { q: "Quantas unidades posso levar?", r: ["Até 10 de cada título, conforme o estoque."] },
    { q: "Como comparo duas HQs?", r: ["Toque em Comparar no card de cada uma, até 4 por vez, e abra a comparação."], link: { href: "/comparar", nome: "Abrir comparação" } }] },
  pagamento: { titulo: "Pagamento", sub: "Pix, cartão ou boleto: como cada um funciona.", icone: "pagamento", itens: [
    { q: "Pix", r: ["Tem 5% de desconto sobre os produtos e costuma ser confirmado na hora."] },
    { q: "Cartão de crédito", r: ["Em até 6 vezes sem juros, com parcela mínima de R$ 30. Cada compra mostra o número de parcelas disponível."] },
    { q: "Boleto", r: ["A confirmação leva até 2 dias úteis depois do pagamento. O pedido só é separado após essa confirmação."] },
    { q: "Meus dados de cartão ficam na loja?", r: ["Não. Nenhuma página daqui pede o número do cartão. Ele será digitado na página segura do provedor de pagamento."] },
    { q: "Como o total é calculado?", r: ["Primeiro entram as ofertas, depois o cupom e por fim o desconto do Pix. O frete é somado no final."] },
    { q: "O pagamento já está funcionando?", r: ["Ainda não. Durante a demonstração, o pagamento é simulado e nada é cobrado."] }] },
  entrega: { titulo: "Entrega", sub: "Envio, prazos e acompanhamento.", icone: "entrega", itens: [
    { q: "Quais são as formas de envio?", r: ["Econômico, de 6 a 10 dias úteis, por R$ 14,90. Expresso, de 2 a 4 dias úteis, por R$ 27,90.", "Os valores e prazos são de demonstração, iguais para todos os CEPs."] },
    { q: "Quando o frete é grátis?", r: ["Em compras a partir de R$ 199 em produtos, o envio econômico é grátis. O cupom FRETEGRATIS libera o mesmo benefício a partir de R$ 100."] },
    { q: "Como acompanho a entrega?", r: ["A página do pedido mostra cada etapa: pagamento, separação, envio e entrega."], link: { href: "/rastrear", nome: "Rastrear pedido" } },
    { q: "Como funciona a pré-venda?", r: ["Você reserva o título antes da chegada ao estoque. A loja informará a data de envio de cada lançamento."] },
    { q: "Errei o endereço. E agora?", r: ["Se o pedido ainda aguarda pagamento, cancele e refaça com o endereço certo. Depois disso, fale com o atendimento."], link: { href: "/contato", nome: "Falar com a loja" } }] },
  "trocas-e-devolucoes": { titulo: "Trocas e devoluções", sub: "Seus direitos e como pedir ajuda.", icone: "trocas", provisorio: true, itens: [
    { q: "Posso desistir da compra?", r: ["Sim. Em compras pela internet, o Código de Defesa do Consumidor garante 7 dias, contados do recebimento, para desistir."] },
    { q: "A HQ chegou com defeito", r: ["Fale com o atendimento e descreva o problema. Guarde a embalagem e, se puder, tire fotos da edição e da caixa."] },
    { q: "Como peço uma troca?", r: ["Os detalhes serão confirmados antes da abertura da loja. O caminho previsto é este:"], passos: ["Escreva pela página de contato com o número do pedido.", "Escolha o assunto Troca ou devolução.", "Aguarde as instruções de envio."], link: { href: "/contato", nome: "Ir para o contato" } }] },
  "termos-de-uso": { titulo: "Termos de uso", sub: "As regras para usar a loja.", icone: "termos", provisorio: true, itens: [
    { q: "1. Sobre a loja", r: ["A Meus Quadrinhos vende histórias em quadrinhos, mangás e graphic novels. Nesta fase, o site funciona como demonstração, sem venda real.", "Os dados de identificação da empresa serão publicados aqui antes da abertura."] },
    { q: "2. Conta e senha", r: ["Informe dados verdadeiros e não compartilhe sua senha. Na demonstração, a conta fica guardada somente no seu navegador."] },
    { q: "3. Preços, ofertas e estoque", r: ["Preços e condições podem mudar, mas vale o valor mostrado na confirmação do pedido. Cupons não se somam entre si."] },
    { q: "4. Pedidos", r: ["O pedido depende da confirmação do pagamento e do estoque. Se um item faltar depois do pagamento, a loja deve avisar e oferecer solução ou reembolso."] },
    { q: "5. Avaliações", r: ["Escreva sobre a obra ou a compra. Ofensas, propaganda e conteúdo ilegal podem ser removidos."] },
    { q: "6. Direitos autorais", r: ["Títulos, personagens e marcas pertencem aos seus donos. O conteúdo do site não pode ser copiado para uso comercial sem autorização."] },
    { q: "7. Seus direitos", r: ["Nada nestes termos reduz os direitos garantidos pelo Código de Defesa do Consumidor."] }] },
  privacidade: { titulo: "Política de privacidade", sub: "O que o site guarda e como apagar.", icone: "privacidade", provisorio: true, itens: [
    { q: "O que fica no seu navegador", r: ["Carrinho, favoritos, comparação, títulos vistos, cupom, conta, endereços, avaliações e pedidos ficam no armazenamento local do navegador."] },
    { q: "O que é enviado ao servidor", r: ["Ao confirmar um pedido, os itens, seus dados de contato e o endereço são enviados para conferência. Nesta versão, o servidor não guarda essas informações.", "Quando o pagamento estiver ligado, os dados do pedido também irão para o provedor de pagamento e, por e-mail, para a loja.", "O CEP digitado no endereço é consultado no serviço ViaCEP para preencher rua, bairro e cidade. Só o número do CEP é enviado."] },
    { q: "Contato e newsletter", r: ["Nome, e-mail e mensagem são usados só para responder a você ou enviar as novidades que pediu."] },
    { q: "Dados de cartão", r: ["Nenhuma página pede número de cartão. Isso acontecerá no ambiente do provedor de pagamento."] },
    { q: "Como apagar seus dados", r: ["Em Minha conta, abra Configurações e escolha Excluir conta. Limpar os dados do site no navegador apaga todo o resto."], link: { href: "/conta", nome: "Abrir minha conta" } },
    { q: "Seus direitos pela LGPD", r: ["Você pode pedir acesso, correção ou exclusão dos seus dados. O canal oficial será publicado aqui antes da abertura da loja."] }] },
};
