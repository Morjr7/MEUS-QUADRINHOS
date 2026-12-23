# Meus Quadrinhos

Loja virtual de HQs, mangás e graphic novels. Next.js (App Router), React, TypeScript, Tailwind CSS e ícones Lucide.

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Para produção: `npm run build` e `npm start`.

## Onde mexer

| O quê | Onde |
| --- | --- |
| Produtos | `src/data/produtos.json` |
| Categorias, editoras e opções de filtro | `src/data/taxonomia.ts` |
| Banners da página inicial | `src/data/banners.ts` |
| Matérias | `src/data/noticias.ts` |
| Contato, redes sociais, endereço do site, modo demonstração | `src/lib/site.ts` |
| Cores e fontes | `src/app/globals.css` |
| Busca, filtros e ordenação | `src/lib/catalogo.ts` |
| Carrinho, favoritos, conta e pedidos | `src/lib/store.ts` |
| Ajuda, termos e privacidade | `src/data/ajuda.ts` |
| Frete, cupons, Pix e parcelas | `src/lib/comercial.ts` |
| Pedido e pagamento (servidor) | `src/app/api/pedidos/route.ts` |
| Contato e newsletter (servidor) | `src/app/api/contato/route.ts` |

**Capas reais:** coloque a imagem autorizada em `public/capas/` e adicione `"imagens": ["/capas/arquivo.webp"]` ao produto. Ela substitui a arte ilustrativa em todo o site.

**Cupons de exemplo:** `HEROI10` (10% nos produtos) e `FRETEGRATIS` (frete econômico a partir de R$ 100).

## Colocar no ar na Vercel

1. Entre em [vercel.com](https://vercel.com) com a sua conta do GitHub.
2. Clique em **Add New > Project**, escolha **MEUS-QUADRINHOS** e clique em **Import**.
3. Não mude as configurações e clique em **Deploy**. A loja de demonstração já funciona sem nenhuma variável.
4. Se usar um domínio próprio, cadastre o endereço em **Settings > Environment Variables** como `NEXT_PUBLIC_SITE_URL` e escolha **Redeploy** em **Deployments**. Sem isso, a loja usa o endereço que a Vercel criou.

O plano gratuito da Vercel é para uso pessoal e não comercial. Para vender, confira o plano adequado.

## Variáveis

A lista está em `.env.example`. No computador, copie para `.env.local`. Nunca envie chaves para o GitHub.

| Variável | Para quê |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Endereço público, usado em links, sitemap e retorno do pagamento |
| `MERCADOPAGO_ACCESS_TOKEN` | Criar a cobrança no Mercado Pago e confirmar o pagamento na página do pedido |
| `RESEND_API_KEY` | Enviar os e-mails de contato, newsletter e aviso de novo pedido |
| `CONTATO_PARA` | E-mail que recebe as mensagens e os pedidos |
| `CONTATO_DE` | Remetente, em domínio verificado no Resend |

Sem as variáveis de e-mail, os formulários avisam que a mensagem ainda não foi enviada.

## O que é demonstração

- Preços, estoque, formatos, notas e etiquetas são fictícios. Os títulos da editora "Independentes" também.
- Conta, pedidos e avaliações ficam no `localStorage` do navegador. Não há banco de dados, e esse login não serve para produção.
- O frete tem valores fixos e o pagamento é simulado na página do pedido.

## Antes de vender de verdade

1. Dados reais em `produtos.json`: preço, estoque, formato, páginas, ISBN e classificação.
2. Banco de dados e login no servidor, no lugar de `store.ts`, com baixa de estoque.
3. Conta no Mercado Pago, `MERCADOPAGO_ACCESS_TOKEN` cadastrado e uma compra de teste completa. A integração ainda não foi testada com uma conta real.
4. Aviso automático de pagamento (webhook), junto com o banco de dados. Hoje a página do pedido consulta o Mercado Pago enquanto está aberta; a loja deve conferir o pagamento no painel antes de enviar.
5. Cotação de frete real no lugar da tabela de `comercial.ts`.
6. Dados da empresa, termos, privacidade e trocas revisados por um profissional.
7. Licença para usar personagens da Marvel e da DC na logo, nos banners e nas capas (`src/components/arte/Herois.tsx` e `Motivo.tsx`).
8. `demo: false` em `src/lib/site.ts`. Isso liga a cobrança, libera os buscadores e esconde as notas fictícias.
