/**
 * Testes de ponta a ponta. Com a loja rodando: BASE_URL=http://localhost:3000 node tests/loja.mjs
 * Precisa do Playwright instalado (npm i -D playwright, ou global).
 */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const U = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const FOTOS = process.env.FOTOS; // pasta opcional para capturas
let certos = 0, falhas = 0;
const ok = (nome, passou, extra = "") => { passou ? certos++ : falhas++; if (!passou || process.env.DETALHES) console.log(passou ? "ok    " : "FALHOU", nome, extra); };
/** Repete a checagem até passar ou vencer o prazo. */
const ate = async (nome, f, ms = 6000) => {
  const fim = Date.now() + ms;
  let v;
  do { v = await Promise.resolve(f()).catch(() => false); if (v) break; await new Promise((r) => setTimeout(r, 60)); } while (Date.now() < fim);
  ok(nome, !!v);
};
const b = await chromium.launch();
const cena = async (nome, f, o = {}) => {
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", ...o });
  c.setDefaultTimeout(12000);
  const p = await c.newPage();
  p.on("pageerror", (e) => ok(`${nome}: erro de página`, false, e.message.slice(0, 200)));
  p.on("console", (m) => /hydrat|same key/i.test(m.text()) && ok(`${nome}: console`, false, m.text().slice(0, 300)));
  try { await f(p); } catch (e) { ok(nome, false, e.message.slice(0, 500)); if (FOTOS) await p.screenshot({ path: `${FOTOS}/falha-${nome}.png` }); }
  await c.close();
};
const foto = (p, n) => FOTOS && p.screenshot({ path: `${FOTOS}/${n}.png` });
const total = async (p) => Number((await p.locator("main [role=status]").first().innerText()).match(/de (\d+)/)?.[1]);
const nav = (p, u) => p.goto(U + u, { waitUntil: "load" });
const semear = (p, dados) => p.addInitScript((d) => { for (const [k, v] of Object.entries(d)) if (localStorage.getItem(k) === null) localStorage.setItem(k, JSON.stringify(v)); }, dados);
const endereco = { cep: "01001-000", rua: "Rua A", numero: "10", complemento: "", bairro: "Centro", cidade: "São Paulo", uf: "SP" };
const pedido = { itens: [{ id: 2, qtd: 1 }], cupom: null, envio: "economico", pagamento: "pix", nome: "Ana Teste", email: "ana@exemplo.com", telefone: "(11) 99999-0000", endereco, parcelas: 1 };

await Promise.all([
  cena("catalogo", async (p) => {
    await nav(p, "/catalogo"); await p.waitForSelector("main article");
    const todos = await total(p), a = p.locator("aside[aria-label=Filtros]"), cards = p.locator("main article");
    await a.getByLabel("Marvel", { exact: false }).first().check();
    await ate("filtro por editora", async () => (await total(p)) < todos && p.url().includes("editora=marvel"));
    const m = await total(p); await a.getByLabel("DC Comics").check(); await ate("duas editoras somam", async () => (await total(p)) > m);
    await a.getByRole("button", { name: "Limpar filtros" }).click(); await ate("limpar filtros", async () => (await total(p)) === todos);
    const t1 = await p.locator("main article h2").first().innerText();
    await p.getByRole("button", { name: "Página 2", exact: true }).click(); await ate("paginação", async () => (await p.locator("main article h2").first().innerText()) !== t1);
    await p.getByRole("button", { name: /^Carregar mais/ }).click(); await ate("carregar mais", async () => (await cards.count()) === 24);
    await p.locator("main select").first().selectOption("menor-preco");
    await ate("ordenar por preço", async () => { const v = (await p.locator("main article .font-bold.tabular-nums, main article span.font-bold").allInnerTexts()).map((s) => Number(s.replace(/[^\d,]/g, "").replace(",", "."))).filter(Boolean); return v.length > 5 && v.every((x, i) => !i || x >= v[i - 1]); });
    const busca = p.getByRole("searchbox", { name: "Buscar dentro do catálogo" });
    await busca.fill("batman"); await ate("busca no catálogo", async () => p.url().includes("q=batman") && (await total(p)) < 20);
    await busca.fill("zzzzqq"); await ate("sem resultados", () => p.locator("main").getByText("Nenhuma HQ encontrada").isVisible());
    await p.getByRole("button", { name: "Ver todo o catálogo" }).click(); await ate("volta tudo", async () => (await total(p)) === todos && (await busca.inputValue()) === "");
    await p.getByRole("button", { name: "Ver em lista" }).click(); await ate("modo lista", () => p.url().includes("ver=lista"));
    await foto(p, "lista");
  }),
  cena("busca", async (p) => {
    for (const [q, e] of [["BATMAN", "Batman"], ["percepolis", "Persépolis"], ["homem aranha", "Homem-Aranha"], ["spider", "Homem-Aranha"], ["coringa", "Piada Mortal"], ["neil gaiman", "Sandman"], ["watchmem", "Watchmen"]]) {
      await nav(p, `/catalogo?q=${encodeURIComponent(q)}`); await ate(`busca “${q}”`, async () => (await p.locator("main article h2").allInnerTexts()).some((t) => t.includes(e)));
    }
    await nav(p, "/"); const i = p.locator("header").getByRole("combobox").first();
    await ate("sugestões", async () => { await i.fill(""); await i.fill("batman"); await p.waitForTimeout(200); return p.locator("header [role=option]").first().isVisible(); });
    await i.press("ArrowDown"); await i.press("Enter"); await p.waitForURL("**/produto/**"); ok("sugestão pelo teclado", true);
  }),
  cena("compra", async (p) => {
    await nav(p, "/produto/watchmen");
    await p.getByRole("button", { name: "Aumentar" }).first().click(); await p.locator("main").getByRole("button", { name: /^Adicionar ao carrinho/ }).first().click();
    await ate("aviso de adicionado", () => p.getByText("Produto adicionado ao carrinho!").isVisible());
    await p.reload(); await ate("carrinho persiste", () => p.locator("header").getByRole("link", { name: "Carrinho, 2 itens" }).isVisible());
    await p.locator("header").getByRole("link", { name: /^Carrinho/ }).click();
    const g = p.locator("dialog[open]"); await ate("sacola abre", () => g.getByText("Frete econômico grátis").isVisible()); await foto(p, "sacola");
    await g.getByRole("button", { name: "Diminuir" }).click(); await ate("frete grátis recalcula", () => g.getByText("para o frete grátis").isVisible());
    await g.getByRole("link", { name: "Ver carrinho completo" }).click(); await p.waitForURL("**/carrinho");
    const r = p.locator("main aside"); await r.getByLabel("Cupom de desconto").fill("NADA"); await r.getByRole("button", { name: "Aplicar" }).click(); await ate("cupom inválido", () => r.getByText("Cupom não encontrado").isVisible());
    await r.getByLabel("Cupom de desconto").fill("heroi10"); await r.getByRole("button", { name: "Aplicar" }).click(); await ate("cupom de 10%", async () => (await r.innerText()).includes("143,91")); await foto(p, "carrinho");
    await r.getByRole("link", { name: "Finalizar compra" }).click(); await p.waitForURL("**/checkout");
    const m = p.locator("main form").filter({ hasNotText: "Cupom de desconto" }).last(), c = () => p.getByRole("button", { name: "Continuar" }).click();
    await c(); await ate("valida e foca", async () => (await p.getByText("Informe nome e sobrenome").isVisible()) && (await p.evaluate(() => document.activeElement?.id)) === "nome");
    await m.getByLabel("Nome completo").fill("Ana Teste"); await m.getByLabel("E-mail").fill("ana@exemplo.com"); await m.getByLabel("Telefone").pressSequentially("11999990000");
    ok("máscara de telefone", (await m.getByLabel("Telefone").inputValue()) === "(11) 99999-0000"); await c();
    await m.getByLabel("CEP").pressSequentially("01001000"); await ate("estado pelo CEP", async () => (await p.locator("#uf").inputValue()) === "SP");
    for (const [k, v] of [["Rua", "Rua A"], ["Número", "10"], ["Bairro", "Centro"], ["Cidade", "São Paulo"]]) await m.getByLabel(k).fill(v);
    await p.reload(); await ate("rascunho sobrevive ao recarregar", async () => (await m.getByLabel("Rua").inputValue()) === "Rua A"); await c();
    await c(); await ate("exige envio", () => p.getByText("Escolha uma forma de envio").isVisible()); await m.getByText("Econômico").click(); await c();
    await m.getByText("Cartão de crédito").click(); ok("parcelas", (await p.locator("#vezes option").count()) === 5); await foto(p, "pagamento"); await m.getByText("Pix", { exact: true }).click(); await c();
    // 159,90 - 10% = 143,91; - 5% Pix = 136,71; + 14,90
    await ate("total final", async () => (await p.locator("main aside").innerText()).includes("151,61")); await foto(p, "revisao");
    await p.getByRole("button", { name: /^Confirmar/ }).click(); await p.waitForURL("**/pedido?n=*"); await ate("página do pedido", () => p.getByRole("heading", { name: "Pague com Pix" }).isVisible()); await foto(p, "pedido");
    ok("valor oficial do servidor", (await p.locator("main aside").innerText()).includes("151,61")); const n = new URL(p.url()).searchParams.get("n");
    await p.getByRole("button", { name: "Simular pagamento" }).click(); await ate("pagamento simulado", async () => (await p.locator("[aria-current=step]").innerText()).includes("Pagamento aprovado"));
    await nav(p, "/rastrear"); await p.locator("main").getByLabel("Número do pedido").fill(n.toLowerCase()); await p.locator("main").getByLabel("E-mail").fill("errado@x.com"); await p.locator("main form button").click(); await ate("rastreio nega e-mail errado", () => p.getByText("Não achamos esse pedido").isVisible());
    await p.locator("main").getByLabel("E-mail").fill("ana@exemplo.com"); await p.locator("main form button").click(); await p.waitForURL("**/pedido?n=*"); ok("rastreio", true);
    for (const w of [320, 768]) { await p.setViewportSize({ width: w, height: 800 }); await ate(`pedido sem rolagem lateral ${w}`, () => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 1500); }
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.getByRole("button", { name: "Comprar de novo" }).click(); await ate("comprar de novo", () => p.locator("header").getByRole("link", { name: "Carrinho, 1 item" }).isVisible());
  }),
  cena("conta", async (p) => {
    await nav(p, "/conta"); const m = p.locator("main"), enviar = () => m.locator("form button:not([type=button])").first().click();
    await m.getByRole("button", { name: "Criar conta" }).first().click(); await m.getByLabel("Nome completo").fill("Bia Teste"); await p.locator("#email").fill("bia@exemplo.com"); await p.locator("#senha").fill("teste1234"); await p.locator("#senha2").fill("x"); await enviar();
    await ate("senhas diferentes", () => p.getByText("As senhas não são iguais").isVisible()); await p.locator("#senha2").fill("teste1234"); await enviar(); await ate("cadastro", () => m.getByRole("heading", { name: "Dados pessoais" }).isVisible());
    await m.getByRole("button", { name: "Configurações" }).click(); await p.locator("#atual").fill("errada"); await p.locator("#nova").fill("novasenha1"); await m.getByRole("button", { name: "Alterar senha" }).click(); await ate("senha atual errada", () => p.getByText("A senha atual não confere").isVisible());
    await p.locator("#atual").fill("teste1234"); await m.getByRole("button", { name: "Alterar senha" }).click(); await ate("troca de senha", () => p.getByText("Senha alterada").isVisible());
    await m.getByRole("button", { name: "Sair da conta" }).click(); await p.locator("#email").fill("bia@exemplo.com"); await p.locator("#senha").fill("teste1234"); await enviar(); await ate("senha antiga recusada", () => p.getByText("não conferem").isVisible());
    await p.locator("#senha").fill("novasenha1"); await enviar(); await ate("entra com a nova", () => m.getByRole("heading", { name: "Dados pessoais" }).isVisible()); await foto(p, "conta");
    await p.setViewportSize({ width: 320, height: 800 });
    for (const aba of ["Dados pessoais", "Pedidos em andamento", "Histórico de compras", "Endereços", "Favoritos", "Configurações"]) {
      await m.getByRole("navigation", { name: "Área do cliente" }).getByRole("button", { name: aba }).click();
      await ate(`conta sem rolagem lateral: ${aba}`, () => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 1500);
    }
  }),
  cena("favoritos-e-comparar", async (p) => {
    await nav(p, "/catalogo"); await p.waitForSelector("main article");
    await p.locator("main").getByRole("button", { name: /^Favoritar/ }).first().click(); await ate("favorito no topo", () => p.locator("header").getByRole("link", { name: /^Favoritos, 1/ }).isVisible());
    for (const i of [0, 1, 2, 3, 4]) await p.locator("main").getByRole("button", { name: /^Comparar/ }).nth(i).click();
    await ate("limite da comparação", () => p.getByText("Comparação cheia").isVisible()); await nav(p, "/comparar"); await ate("tabela com 4", async () => (await p.locator("main thead img, main thead svg[role=img]").count()) === 4); await foto(p, "comparar");
    await nav(p, "/favoritos"); await ate("página de favoritos", async () => (await p.locator("main article").count()) === 1);
  }),
  cena("api", async (p) => {
    const post = (d) => p.request.post(`${U}/api/pedidos`, { headers: { "Content-Type": "application/json" }, data: d });
    const r = await post({ ...pedido, itens: [{ id: 2, qtd: 1, preco: 0.01 }], total: 1, totais: { total: 1 } }), d = await r.json();
    ok("api ignora preço adulterado", r.status() === 200 && d.totais.total === 166.8, JSON.stringify(d.totais ?? d));
    for (const [n, x, s] of [["acima do estoque", { itens: [{ id: 2, qtd: 999 }] }, 409], ["esgotado", { itens: [{ id: 27, qtd: 1 }] }, 409], ["quantidade negativa", { itens: [{ id: 2, qtd: -1 }] }, 409], ["fração", { itens: [{ id: 2, qtd: 1.5 }] }, 409], ["repetido", { itens: [{ id: 2, qtd: 1 }, { id: 2, qtd: 1 }] }, 409], ["inexistente", { itens: [{ id: 999999, qtd: 1 }] }, 409], ["vazio", { itens: [] }, 409], ["sem itens", { itens: null }, 400], ["e-mail", { email: "x" }, 400], ["endereço", { endereco: null }, 400], ["envio", { envio: "nave" }, 400], ["pagamento", { pagamento: "fiado" }, 400]])
      ok(`api recusa: ${n}`, (await post({ ...pedido, ...x })).status() === s);
    for (const x of ["{", "null", "[]", "1"]) ok(`api corpo ${x}`, (await post(Buffer.from(x))).status() === 400);
    ok("api cupom abaixo do mínimo", (await (await post({ ...pedido, itens: [{ id: 9, qtd: 1 }], cupom: "FRETEGRATIS" })).json()).cupom === null);
    ok("contato valida", (await p.request.post(`${U}/api/contato`, { data: { email: "x" } })).status() === 400);
  }),
  cena("celular", async (p) => {
    await semear(p, { "mq:carrinho": [{ id: 2, qtd: 1 }] });
    await nav(p, "/catalogo"); await p.waitForSelector("main article"); await foto(p, "m-catalogo"); await p.getByRole("button", { name: /^Filtros/ }).click(); await p.locator("dialog[open]").getByLabel("JBC").check(); await p.locator("dialog[open]").getByRole("button", { name: /^Ver \d+ HQ/ }).click(); await ate("filtros no celular", () => p.url().includes("editora=jbc"));
    await nav(p, "/checkout"); await p.locator("main details summary").click(); await ate("resumo recolhível", () => p.locator("main details").getByText("Subtotal").isVisible()); await foto(p, "m-checkout");
    for (const u of ["/", "/catalogo", "/catalogo?ver=lista", "/produto/watchmen", "/carrinho", "/checkout", "/comparar", "/conta", "/rastrear"]) for (const w of [320, 390, 768]) {
      await p.setViewportSize({ width: w, height: 800 }); await nav(p, u);
      const d = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok(`sem rolagem lateral ${u} ${w}`, d <= 0, `+${d}px`);
    }
  }, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }),
  cena("personagens-e-junto", async (p) => {
    await nav(p, "/personagens"); await ate("lista de personagens", async () => (await p.locator('main a[href^="/personagens/"]').count()) > 5);
    await nav(p, "/personagens/batman"); await ate("página do Batman", async () => (await p.locator("h1").innerText()).toLowerCase().includes("batman") && (await p.locator("main article").count()) > 0); await foto(p, "batman");
    await nav(p, "/produto/watchmen"); const j = p.locator("section").filter({ has: p.getByRole("heading", { name: "Compre junto" }) });
    const n = await j.getByRole("checkbox").count(); await j.getByRole("checkbox").last().uncheck(); await j.getByRole("button", { name: /^Adicionar/ }).click();
    await ate("compre junto", () => p.locator("header").getByRole("link", { name: new RegExp(`^Carrinho, ${n - 1} ite`) }).isVisible());
  }),
  cena("barra-de-compra", async (p) => {
    await nav(p, "/produto/watchmen"); const r = p.getByRole("region", { name: "Compra rápida" }); ok("barra escondida no topo", !(await r.isVisible()));
    await ate("barra aparece ao rolar", async () => { await p.evaluate(() => scrollTo(0, 2600)); return r.isVisible(); }); await r.getByRole("button").click();
    await ate("barra adiciona", () => p.getByText("Produto adicionado ao carrinho!").isVisible()); await foto(p, "m-barra");
  }, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }),
  cena("dados-corrompidos", async (p) => {
    const ruim = { a: [null] };
    await semear(p, { "mq:favoritos": ruim, "mq:contas": ruim, "mq:sessao": ruim, "mq:cupom": ruim, "mq:pedidos:2": [null, ruim], "mq:vistos": ["x", 3], "mq:comparar": [9999], "mq:avaliacoes": ruim, "mq:carrinho": [null, { id: 9999, qtd: 1 }, { id: 2, qtd: -4 }, { id: 65, qtd: 9999 }] });
    for (const u of ["/", "/favoritos", "/comparar", "/conta", "/checkout", "/pedido?n=x"]) { await nav(p, u); await ate(`abre com dados corrompidos ${u}`, () => p.locator("main h1").first().isVisible()); }
    await nav(p, "/carrinho"); await ate("carrinho descarta itens inválidos", async () => (await p.locator("main ul > li").count()) === 1);
  }),
  cena("celular-deitado", async (p) => {
    await nav(p, "/"); ok("barra inferior some com pouca altura", !(await p.getByRole("navigation", { name: "Atalhos" }).isVisible()));
    ok("título do banner visível", await p.locator("h1").isVisible());
  }, { viewport: { width: 667, height: 375 }, hasTouch: true, isMobile: true }),
  cena("api", async (p) => {
    const st = async (u) => (await p.request.get(U + u)).status();
    ok("CEP inválido recusado", (await st("/api/cep/123")) === 400); ok("status inválido recusado", (await st("/api/pedidos/status?n=x")) === 400); ok("status de demonstração", (await st("/api/pedidos/status?n=DEMO-1A2B3C4D")) === 200);
  }),
  cena("links", async (p) => {
    const vistos = new Set(["/"]), fila = ["/"];
    while (fila.length) await Promise.all(fila.splice(0, 10).map(async (u) => {
      const r = await p.request.get(U + u); if (!r.ok()) return ok(`link ${u}`, false, String(r.status()));
      for (const [, h] of (await r.text()).matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) if (!vistos.has(h)) { vistos.add(h); fila.push(h); }
    }));
    ok("links internos", vistos.size > 40, String(vistos.size)); ok("404", (await p.request.get(`${U}/nao-existe`)).status() === 404);
  }),
]);
await b.close();
console.log(`${certos} passaram, ${falhas} falharam`);
process.exit(falhas ? 1 : 0);
