import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import CategorySection from "@/components/content/CategorySection";
import CategoryIcon from "@/components/content/CategoryIcon";
import BrazilMap from "@/components/charts/BrazilMap";
import { CONTENT_CATEGORIES } from "@/data/content-types";
import { getOrganizationsByCategory } from "@/data/organizations";
import {
  EVANGELICAL_SOURCE,
  EVANGELICAL_SOURCE_URL,
  TOTAL_EVANGELICAL_POPULATION,
  TOTAL_EVANGELICAL_SHARE,
} from "@/data/statistics";

const formatNumber = (value: number) => value.toLocaleString("pt-BR");

export default function Home() {
  const shelves = CONTENT_CATEGORIES.map((category) => ({
    category,
    items: getOrganizationsByCategory(category.id),
  }));

  return (
    <>
      {/* Hero */}
      <section className="bg-pergaminho texture-paper border-b border-border">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div className="animate-fade-up text-center lg:text-left">
            <p className="eyebrow mb-5">Unidade na diversidade</p>
            <h1 className="text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
              O mosaico da fé evangélica <span className="signature-italic">brasileira</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-serif text-xl leading-relaxed text-muted-foreground lg:mx-0">
              Denominações, obras sociais, seminários e publicações reunidos numa só estante,
              para evangélicos e não evangélicos se conhecerem melhor.
            </p>

            <form
              action="/busca"
              method="get"
              role="search"
              className="mx-auto mt-9 flex max-w-xl items-center gap-2 rounded-full border border-border bg-card p-1.5 pl-5 shadow-[0_10px_30px_-18px_rgba(75,46,57,0.5)] focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30 lg:mx-0"
            >
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <label htmlFor="busca-home" className="sr-only">
                Buscar organizações
              </label>
              <input
                id="busca-home"
                type="search"
                name="q"
                required
                maxLength={100}
                placeholder="Busque por nome, cidade ou tema..."
                className="min-w-0 flex-1 bg-transparent py-2 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Pesquisar
              </button>
            </form>

            <div className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-5 lg:mx-0 lg:justify-start">
              <p className="font-display text-5xl font-semibold leading-none text-primary">
                {formatNumber(TOTAL_EVANGELICAL_POPULATION)}
                <span className="ml-1 text-2xl">mi</span>
              </p>
              <div className="h-12 w-px bg-ornament/60" aria-hidden="true" />
              <p className="text-left text-sm leading-snug text-muted-foreground">
                de evangélicos no Brasil, {formatNumber(TOTAL_EVANGELICAL_SHARE)}% da população
                <br />
                com 10 anos ou mais <span className="text-foreground/70">({EVANGELICAL_SOURCE})</span>
              </p>
            </div>
          </div>

          <figure className="animate-fade-up mx-auto w-full max-w-md [animation-delay:120ms]">
            <div className="relative rounded-2xl border border-border bg-card/70 p-4 shadow-[0_24px_60px_-30px_rgba(75,46,57,0.45)] sm:p-6">
              <span className="absolute left-3 top-2 text-sm text-ornament" aria-hidden="true">✦</span>
              <span className="absolute right-3 top-2 text-sm text-ornament" aria-hidden="true">✦</span>
              <span className="absolute bottom-2 left-3 text-sm text-ornament" aria-hidden="true">✦</span>
              <span className="absolute bottom-2 right-3 text-sm text-ornament" aria-hidden="true">✦</span>
              <BrazilMap />
            </div>
            <figcaption className="mt-3 text-center text-xs text-muted-foreground">
              Percentual de evangélicos por estado, entre as pessoas de 10 anos ou mais ·{" "}
              <a href={EVANGELICAL_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="link-classic">
                {EVANGELICAL_SOURCE}
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* A estante: atalhos por categoria */}
      <section aria-labelledby="estante" className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <p className="eyebrow mb-3">A estante</p>
            <h2 id="estante" className="text-4xl text-foreground sm:text-5xl">
              Explore por categoria
            </h2>
            <div className="ornament-divider mt-6 text-sm" aria-hidden="true">✦</div>
          </div>

          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {shelves.map(({ category, items }) => (
              <li key={category.id}>
                <Link
                  href={`/${category.slug}`}
                  className="card-lift group relative flex aspect-[5/4] flex-col justify-between overflow-hidden rounded-lg py-5 pl-7 pr-4 text-luz-estelar sm:py-6 sm:pl-9 sm:pr-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:aspect-[16/9]"
                >
                  <span className="book-cover" style={{ "--tone": category.tone } as React.CSSProperties} aria-hidden="true" />
                  <CategoryIcon categoryId={category.id} className="relative h-6 w-6 text-luz-estelar/90" />
                  <span className="relative">
                    <span className="block hyphens-auto font-display text-lg font-semibold leading-tight sm:text-2xl">
                      {category.name}
                    </span>
                    <span className="mt-1 block text-xs text-luz-estelar/80">
                      {items.length} {items.length === 1 ? "registro" : "registros"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prateleiras */}
      <div className="border-t border-border bg-secondary/30">
        {shelves
          .filter(({ items }) => items.length > 0)
          .map(({ category, items }) => (
            <CategorySection key={category.id} category={category} items={items} />
          ))}
      </div>

      {/* Chamado final */}
      <section className="bg-[linear-gradient(135deg,#7a4e2d_0%,#4b2e39_100%)] text-creme">
        <div className="container mx-auto flex flex-col items-center gap-6 px-4 py-16 text-center">
          <span className="text-dourado" aria-hidden="true">✦ ✧ ✦</span>
          <h2 className="max-w-2xl text-3xl text-creme sm:text-4xl">
            Conhece uma organização que deveria estar nesta estante?
          </h2>
          <p className="max-w-xl font-serif text-lg text-creme/85">
            O Mapa cresce com a ajuda de quem conhece a obra de perto. Envie a sua sugestão.
          </p>
          <Link
            href="/recomendacoes"
            className="group inline-flex items-center gap-2 rounded-md border border-dourado bg-creme px-6 py-3 text-sm font-semibold text-vinho transition-colors hover:bg-luz-estelar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dourado focus-visible:ring-offset-2 focus-visible:ring-offset-vinho"
          >
            Enviar recomendação
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
