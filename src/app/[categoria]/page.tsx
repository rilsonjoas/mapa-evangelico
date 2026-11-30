import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategorySection from "@/components/content/CategorySection";
import PageHero from "@/components/content/PageHero";
import { CONTENT_CATEGORIES, getCategory } from "@/data/content-types";
import { getOrganizationsByCategory } from "@/data/organizations";

type Params = { categoria: string };

// Só as categorias cadastradas existem; qualquer outro slug vira 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return CONTENT_CATEGORIES.map((category) => ({ categoria: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { categoria } = await params;
  const category = getCategory(categoria);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { categoria } = await params;
  const category = getCategory(categoria);
  if (!category) notFound();

  const items = getOrganizationsByCategory(category.id);

  return (
    <>
      <PageHero
        eyebrow={`Estante · ${items.length} ${items.length === 1 ? "registro" : "registros"}`}
        title={category.name}
        subtitle={category.description}
      />

      {items.length > 0 ? (
        <CategorySection category={category} items={items} showViewMore={false} />
      ) : (
        <section className="py-20">
          <div className="container mx-auto max-w-xl px-4 text-center">
            <p className="signature-italic text-2xl">Esta prateleira ainda está vazia.</p>
            <p className="mt-3 font-serif text-lg text-muted-foreground">
              Conhece alguma instituição que deveria estar aqui? Ajude a completar o Mapa.
            </p>
            <Link
              href="/recomendacoes"
              className="mt-8 inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Envie uma recomendação
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
