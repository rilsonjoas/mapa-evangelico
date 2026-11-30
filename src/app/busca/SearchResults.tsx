"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CONTENT_CATEGORIES, Organization } from "@/data/content-types";
import { searchOrganizations } from "@/lib/search";
import OrganizationImage from "@/components/content/OrganizationImage";

const MAX_QUERY_LENGTH = 100;

/** `organizations` vem da página (servidor), porque o catálogo é lido do disco. */
export default function SearchResults({ organizations }: { organizations: Organization[] }) {
  const query = (useSearchParams().get("q") ?? "").slice(0, MAX_QUERY_LENGTH);
  const results = searchOrganizations(organizations, query);
  const categoryById = new Map(CONTENT_CATEGORIES.map((category) => [category.id, category]));

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <form action="/busca" method="get" role="search" className="flex gap-2 mb-10">
        <Input
          type="search"
          name="q"
          defaultValue={query}
          maxLength={MAX_QUERY_LENGTH}
          placeholder="Digite sua pesquisa..."
          aria-label="Termo de busca"
          className="flex-1"
        />
        <Button type="submit">
          <Search className="h-4 w-4" />
          Pesquisar
        </Button>
      </form>

      {query.trim() === "" ? (
        <p className="text-muted-foreground">Digite um termo para pesquisar em todas as categorias.</p>
      ) : results.length === 0 ? (
        <div className="text-muted-foreground space-y-4">
          <p>
            Nenhum resultado para <strong className="text-foreground">&ldquo;{query}&rdquo;</strong>.
          </p>
          <p>
            Sentiu falta de algo?{" "}
            <Link href="/recomendacoes" className="underline hover:text-foreground">
              Envie uma recomendação
            </Link>
            .
          </p>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-6">
            {results.length} {results.length === 1 ? "resultado" : "resultados"} para{" "}
            <strong className="text-foreground">&ldquo;{query}&rdquo;</strong>
          </p>
          <ul className="space-y-4">
            {results.map((org) => {
              const category = categoryById.get(org.category);
              return (
                <li key={`${org.category}/${org.id}`}>
                  <Link
                    href={`/${org.category}/${org.id}`}
                    className="card-lift group flex gap-5 rounded-lg border border-border bg-card p-4"
                  >
                    <span className="relative hidden h-24 w-[4.5rem] shrink-0 overflow-hidden rounded-sm sm:block">
                      <OrganizationImage
                        organization={org}
                        tone={category?.tone}
                        sizes="72px"
                        size="sm"
                      />
                    </span>
                    <span className="min-w-0">
                      {category && <span className="eyebrow">{category.name}</span>}
                      <span className="mt-1 block font-display text-2xl font-semibold leading-tight text-foreground group-hover:text-primary">
                        {org.name}
                      </span>
                      <span className="mt-1 line-clamp-2 block font-serif text-muted-foreground">{org.description}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
