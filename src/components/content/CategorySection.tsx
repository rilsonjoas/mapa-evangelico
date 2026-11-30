import Link from "next/link";
import { ArrowRight, Calendar, ExternalLink, MapPin } from "lucide-react";
import { ContentCategory, Organization } from "@/data/content-types";
import OrganizationImage from "@/components/content/OrganizationImage";
import CategoryIcon from "@/components/content/CategoryIcon";

interface CategorySectionProps {
  category: ContentCategory;
  items: Organization[];
  /** Na home: mostra cabeçalho da prateleira, só os 4 primeiros e o link "ver todos" */
  showViewMore?: boolean;
}

export function OrganizationCard({ item, category }: { item: Organization; category: ContentCategory }) {
  const href = `/${category.slug}/${item.id}`;

  return (
    <article className="group card-lift relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <OrganizationImage
          organization={item}
          tone={category.tone}
          className="transition-transform duration-700 ease-[var(--ease-vela)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.35rem] leading-snug text-foreground">
          {/* O link cobre o card inteiro (::after), mantendo um só alvo de foco por card */}
          <Link
            href={href}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline"
          >
            {item.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 font-serif text-[0.98rem] leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        {(item.location || item.foundedYear) && (
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {item.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {item.location}
              </span>
            )}
            {item.foundedYear && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-serif [font-variant-numeric:oldstyle-nums]">{item.foundedYear}</span>
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between pt-5 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-primary">
            Saiba mais
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
          {item.website && (
            <a
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Site oficial de ${item.name} (abre em nova aba)`}
              className="relative z-10 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function CategorySection({ category, items, showViewMore = true }: CategorySectionProps) {
  const displayItems = showViewMore ? items.slice(0, 4) : items;
  const headingId = `prateleira-${category.id}`;

  return (
    <section aria-labelledby={showViewMore ? headingId : undefined} className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        {showViewMore && (
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-4">
              <span
                className="mt-1 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full text-luz-estelar shadow-sm sm:flex"
                style={{ backgroundColor: category.tone }}
              >
                <CategoryIcon categoryId={category.id} className="h-5 w-5" />
              </span>
              <div>
                <p className="eyebrow mb-1">
                  {items.length} {items.length === 1 ? "registro" : "registros"}
                </p>
                <h2 id={headingId} className="text-3xl text-foreground sm:text-4xl">
                  <Link href={`/${category.slug}`} className="transition-colors hover:text-primary">
                    {category.name}
                  </Link>
                </h2>
                <p className="signature-italic mt-1 text-lg">{category.description}</p>
              </div>
            </div>
            <Link
              href={`/${category.slug}`}
              className="group inline-flex shrink-0 items-center gap-2 self-start text-sm font-medium text-primary sm:self-auto"
            >
              <span className="link-classic">{category.viewAllLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="shelf">
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayItems.map((item) => (
              <li key={item.id}>
                <OrganizationCard item={item} category={category} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
