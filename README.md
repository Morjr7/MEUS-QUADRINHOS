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
| Frete e pagamento | `src/lib/integracoes.ts` |

**Capas reais:** coloque a imagem autorizada em `public/capas/` e adicione `"imagens": ["/capas/arquivo.webp"]` ao produto. Ela substitui a arte ilustrativa em todo o site.

## O que é demonstração

- Preços, estoque, formatos, notas e etiquetas são fictícios. Os títulos da editora "Independentes" também.
- Conta, pedidos e avaliações ficam no `localStorage` do navegador. Não há servidor nem banco de dados, e esse login não serve para produção.
- Frete tem valores fixos. Pagamento, contato e newsletter não enviam nada.

## Antes de abrir a loja

1. Banco de dados e autenticação no servidor, no lugar de `store.ts`.
2. Gateway de pagamento e cotação de frete em `integracoes.ts`, com preços recalculados no servidor.
3. Envio do formulário de contato e da newsletter (procure por `TODO integração`).
4. Dados editoriais reais: páginas, ISBN, classificação, preços e capas autorizadas.
5. Revisão jurídica da política de privacidade e de trocas, e do uso de personagens da Marvel e da DC na logo, nos banners e nas capas (`src/components/arte/Herois.tsx` e `Motivo.tsx`).
6. `NEXT_PUBLIC_SITE_URL` definido e `demo: false` em `src/lib/site.ts`, o que também libera os buscadores.
