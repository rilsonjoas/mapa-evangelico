"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CONTENT_CATEGORIES } from "@/data/content-types";
import { organizations } from "@/data/organizations";
import { searchOrganizations } from "@/lib/search";

const MAX_QUERY_LENGTH = 100;

export default function SearchResults() {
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
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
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
                    className="block rounded-lg border border-border p-5 hover:shadow-md transition-shadow"
                  >
                    {category && (
                      <span className="text-xs font-medium uppercase tracking-wide text-blue-600">
                        {category.name}
                      </span>
                    )}
                    <h2 className="text-lg font-semibold text-foreground mt-1">{org.name}</h2>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{org.description}</p>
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
