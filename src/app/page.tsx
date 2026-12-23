import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Capa, tintas } from "@/components/arte/Capa";
import { Motivo } from "@/components/arte/Motivo";
import { Carousel } from "@/components/inicio/Carousel";
import { CardEditora } from "@/components/inicio/CardEditora";
import { Destaque } from "@/components/inicio/Destaque";
import { Herois } from "@/components/inicio/Herois";
import { Quiz } from "@/components/inicio/Quiz";
import { Vantagens } from "@/components/inicio/Vantagens";
import { CardNoticia } from "@/components/noticias/CardNoticia";
import { BotaoCarrinho } from "@/components/produto/Acoes";
import { Prateleira } from "@/components/produto/Prateleira";
import { Disponibilidade, Etiqueta, Preco } from "@/components/produto/ProductCard";
import { VistosRecentemente } from "@/components/produto/Vistos";
import { CabecaSecao } from "@/components/ui/basicos";
import { banners } from "@/data/banners";
import { noticias } from "@/data/noticias";
import { categorias, editoras, nomeDe } from "@/data/taxonomia";
import { buscarPorSlug, desconto, ordenar, produtos } from "@/lib/catalogo";

export default function Inicio() {
  const ofertas = produtos.filter((p) => p.precoPromocional && p.estoque > 0).sort((a, b) => desconto(b) - desconto(a)).slice(0, 5);
  return (
    <>
      <Carousel banners={banners} />
      <Vantagens />

      <section className="caixa py-14">
        <CabecaSecao titulo="Os mais vendidos" sub="As histórias que estão conquistando os leitores." href="/catalogo?ordem=mais-vendidos" acao="Ver todos" />
        <Prateleira produtos={ordenar(produtos, "mais-vendidos").slice(0, 10)} rotulo="Os mais vendidos" />
      </section>

      <Herois />

      <section className="caixa py-14">
        <CabecaSecao titulo="Recém-chegados" sub="Descubra as novidades que acabaram de chegar." href="/catalogo?ordem=lancamentos" acao="Ver lançamentos" />
        <Prateleira produtos={ordenar(produtos, "lancamentos").slice(0, 10)} rotulo="Recém-chegados" />
      </section>

      <section className="border-y border-line bg-n1 py-14">
        <div className="caixa">
          <CabecaSecao titulo="Explore por editora" sub="Cada casa tem um jeito de contar histórias." href="/editoras" acao="Conhecer editoras" />
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {editoras.filter((e) => e.id !== "outras").map((e) => <li key={e.id}><CardEditora editora={e} /></li>)}
          </ul>
        </div>
      </section>

      <Destaque produto={buscarPorSlug("watchmen")!} />

      <section className="border-y border-red bg-n1 py-14">
        <div className="caixa">
          <CabecaSecao titulo="Ofertas especiais" sub="Preço menor, mesma história." href="/catalogo?oferta=1" acao="Ver todas as ofertas" />
          <ul className="grid gap-4 lg:grid-cols-6">
            {ofertas.map((p, i) => (
              <li key={p.id} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <article className="group flex h-full overflow-hidden rounded-xl border border-[#3d3d3d] bg-n2 transition-colors hover:border-red">
                  <Link href={`/produto/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`shrink-0 overflow-hidden ${i < 2 ? "w-36 sm:w-52" : "w-36"}`}><Capa produto={p} className="w-full transition-transform duration-300 group-hover:scale-104" /></Link>
                  <div className="flex min-w-0 flex-1 flex-col items-start p-4 sm:p-5">
                    <Etiqueta produto={p} />
                    <h3 className={`mt-3 leading-snug font-semibold ${i < 2 ? "sm:text-xl" : ""}`}><Link href={`/produto/${p.slug}`} className="hover:underline">{p.nome}</Link></h3>
                    <p className="mt-1 text-sm text-mute">{nomeDe(p.editora)}</p>
                    <div className="mt-auto pt-3"><Preco produto={p} /><Disponibilidade produto={p} className="mt-1 mb-3" /></div>
                    <BotaoCarrinho produto={p} className="px-5" />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="caixa py-14">
        <CabecaSecao titulo="Escolha seu gênero" sub="Do soco na cara ao silêncio de uma página inteira." />
        <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-5">
          {categorias.filter((c) => c.id !== "suspense").map((c) => {
            const t = tintas[c.arte.tinta];
            return (
              <li key={c.id} className="w-[42%] shrink-0 snap-start sm:w-auto">
                <Link href={`/catalogo?categoria=${c.id}`} className="group relative flex aspect-4/5 flex-col justify-end overflow-hidden rounded-xl border border-[#3d3d3d] transition-colors hover:border-blue-soft">
                  <svg viewBox="0 90 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full transition-transform duration-300 group-hover:scale-105">
                    <rect width="300" height="450" fill={t.fundo} /><Motivo nome={c.arte.motivo} c={t} />
                  </svg>
                  <span className="relative bg-linear-to-t from-ink from-45% to-transparent px-4 pt-14 pb-4">
                    <span className="titulo block text-2xl sm:text-3xl">{c.nome}</span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#d6d6d6] group-hover:text-white">Explorar <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" /></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <Quiz />
      <VistosRecentemente />

      <section className="border-t border-line bg-n1 py-14">
        <div className="caixa">
          <CabecaSecao titulo="Do universo geek" sub="Fique por dentro do mundo dos quadrinhos." href="/noticias" acao="Ver todas as matérias" />
          <ul className="grid gap-5 md:grid-cols-3">{noticias.slice(0, 3).map((n) => <li key={n.slug}><CardNoticia n={n} /></li>)}</ul>
        </div>
      </section>
    </>
  );
}
