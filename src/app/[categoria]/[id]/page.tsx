import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, ExternalLink, Mail, MapPin } from "lucide-react";
import OrganizationImage from "@/components/content/OrganizationImage";
import CategoryIcon from "@/components/content/CategoryIcon";
import { OrganizationCard } from "@/components/content/CategorySection";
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
    title: organization.name,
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

  const correctionSubject = encodeURIComponent(`Correção: ${organization.name}`);

  return (
    <>
      <section className="bg-pergaminho texture-paper border-b border-border">
        <div className="container mx-auto px-4 pb-14 pt-8 sm:pb-20">
          <nav aria-label="Trilha de navegação" className="mb-10 text-sm">
            <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
              <li>
                <Link href="/" className="transition-colors hover:text-primary">Início</Link>
              </li>
              <li aria-hidden="true" className="text-ornament">✦</li>
              <li>
                <Link href={`/${category.slug}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-primary">
                  <ArrowLeft className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
                  {category.name}
                </Link>
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,280px)_1fr] lg:gap-16">
            <div className="animate-fade-up mx-auto w-full max-w-[240px] md:max-w-none">
              <div className="frame-arch relative aspect-[3/4] w-full bg-muted">
                <OrganizationImage
                  organization={organization}
                  tone={category.tone}
                  sizes="280px"
                  priority
                />
              </div>
            </div>

            <div className="animate-fade-up text-center [animation-delay:100ms] md:text-left">
              <p className="eyebrow mb-4 inline-flex items-center gap-2">
                <CategoryIcon categoryId={category.id} className="h-3.5 w-3.5" />
                {category.name}
              </p>
              <h1 className="text-4xl text-foreground sm:text-5xl lg:text-6xl">{organization.name}</h1>

              {(organization.location || organization.foundedYear) && (
                <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground md:justify-start">
                  {organization.location && (
                    <span className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-ornament" aria-hidden="true" />
                      {organization.location}
                    </span>
                  )}
                  {organization.foundedYear && (
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-ornament" aria-hidden="true" />
                      {category.id === "livros" ? "Publicado em" : "Desde"}{" "}
                      <span className="font-serif text-base [font-variant-numeric:oldstyle-nums]">
                        {organization.foundedYear}
                      </span>
                    </span>
                  )}
                </div>
              )}

              <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                {organization.website && (
                  <a
                    href={organization.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Visitar site oficial
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {organization.email && (
                  <a
                    href={`mailto:${organization.email}`}
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {organization.email}
                  </a>
                )}
                {organization.socialMedia.map((social) => (
                  <a
                    key={social.url}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <article className="container mx-auto max-w-3xl px-4 py-14 sm:py-20">
        <h2 className="eyebrow mb-6">Sobre</h2>
        <p className="capitular reading-text text-foreground/90">{organization.description}</p>

        <div className="ornament-divider my-14 text-sm" aria-hidden="true">✦</div>

        <aside className="rounded-lg border border-border bg-secondary/50 px-6 py-5 text-sm text-muted-foreground">
          Encontrou alguma informação incorreta ou desatualizada?{" "}
          <a
            href={`mailto:contato@mapaevangelico.com.br?subject=${correctionSubject}`}
            className="link-classic"
          >
            Envie uma correção
          </a>
          .
        </aside>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="border-t border-border bg-secondary/30 py-14 sm:py-16">
          <div className="container mx-auto px-4">
            <p className="eyebrow mb-2">Na mesma prateleira</p>
            <h2 id="relacionados" className="mb-8 text-3xl text-foreground">
              Mais em {category.name}
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((org) => (
                <li key={org.id}>
                  <OrganizationCard item={org} category={category} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
