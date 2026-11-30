import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, ExternalLink, Mail, MapPin } from "lucide-react";
import OrganizationImage from "@/components/content/OrganizationImage";
import { Button } from "@/components/ui/button";
import { getCategory } from "@/data/content-types";
import { getOrganization, getOrganizationsByCategory, organizations } from "@/data/organizations";

type Params = { categoria: string; id: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return organizations.map((org) => ({ categoria: org.category, id: org.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { categoria, id } = await params;
  const organization = getOrganization(categoria, id);
  if (!organization) return {};
  return {
    title: `${organization.name} - Mapa Evangélico`,
    description: organization.description,
    alternates: { canonical: `/${categoria}/${id}` },
    openGraph: {
      title: organization.name,
      description: organization.description,
      images: organization.image ? [organization.image] : undefined,
    },
  };
}

export default async function OrganizationPage({ params }: { params: Promise<Params> }) {
  const { categoria, id } = await params;
  const category = getCategory(categoria);
  const organization = getOrganization(categoria, id);
  if (!category || !organization) notFound();

  const related = getOrganizationsByCategory(category.id)
    .filter((org) => org.id !== organization.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      <div className={`bg-gradient-to-br ${category.heroGradient ?? "from-blue-50 to-purple-50"} py-10`}>
        <div className="container mx-auto px-4">
          <Link
            href={`/${category.slug}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {category.name}
          </Link>
        </div>
      </div>

      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="grid gap-8 md:grid-cols-[240px_1fr] items-start">
          <div className="relative aspect-square w-full max-w-60 overflow-hidden rounded-xl bg-muted shadow-sm">
            <OrganizationImage organization={organization} color={category.color} sizes="240px" priority />
          </div>

          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">{organization.name}</h1>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground mb-6">
              {organization.location && (
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {organization.location}
                </span>
              )}
              {organization.foundedYear && (
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {category.id === "livros" ? "Publicado em" : "Fundada em"} {organization.foundedYear}
                </span>
              )}
            </div>

            <p className="text-lg leading-relaxed text-foreground/90 mb-8">{organization.description}</p>

            <div className="flex flex-wrap gap-3">
              {organization.website && (
                <Button asChild className="bg-blue-600 hover:bg-blue-700">
                  <a href={organization.website} target="_blank" rel="noopener noreferrer">
                    Visitar site
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {organization.email && (
                <Button asChild variant="outline">
                  <a href={`mailto:${organization.email}`}>
                    <Mail className="h-4 w-4" />
                    {organization.email}
                  </a>
                </Button>
              )}
              {organization.socialMedia.map((social) => (
                <Button asChild variant="outline" key={social.url}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer">
                    {social.platform}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-border pt-10">
            <h2 className="text-xl font-semibold text-foreground mb-6">Mais em {category.name}</h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {related.map((org) => (
                <li key={org.id}>
                  <Link
                    href={`/${category.slug}/${org.id}`}
                    className="block rounded-lg border border-border p-4 hover:shadow-md transition-shadow"
                  >
                    <span className="font-medium text-foreground">{org.name}</span>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{org.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-12 text-sm text-muted-foreground">
          Encontrou alguma informação incorreta ou desatualizada?{" "}
          <Link href="/recomendacoes" className="underline hover:text-foreground">
            Avise-nos
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
