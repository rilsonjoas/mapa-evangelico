import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategorySection from "@/components/content/CategorySection";
import { Button } from "@/components/ui/button";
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
    title: `${category.name} - Mapa Evangélico`,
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
    <div className="min-h-screen">
      <div className={`bg-gradient-to-br ${category.heroGradient ?? "from-blue-50 to-purple-50"} py-16`}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">{category.name}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{category.description}</p>
        </div>
      </div>

      {items.length > 0 ? (
        <CategorySection category={category} items={items} showViewMore={false} />
      ) : (
        <section className="py-16">
          <div className="container mx-auto px-4 text-center max-w-xl">
            <p className="text-lg text-muted-foreground mb-6">
              Ainda não há itens cadastrados nesta categoria. Conhece algum que deveria estar aqui?
            </p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/recomendacoes">Envie uma recomendação</Link>
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
