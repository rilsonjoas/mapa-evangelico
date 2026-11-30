import { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/content/PageHero";
import { organizations } from "@/data/organizations";
import SearchResults from "./SearchResults";

export const metadata: Metadata = {
  title: "Busca",
  description: "Pesquise denominações, organizações paraeclesiásticas, projetos sociais, seminários e publicações.",
  robots: { index: false, follow: true },
};

export default function BuscaPage() {
  // Só os campos usados na busca e nos resultados vão para o cliente
  const searchable = organizations.map(({ id, name, description, category, location, image, socialMedia }) => ({
    id,
    name,
    description,
    category,
    location,
    image,
    socialMedia,
  }));

  return (
    <>
      <PageHero eyebrow="Pesquisar" title="Busca" subtitle="Procure em todas as prateleiras do Mapa." />
      <Suspense fallback={<p className="container mx-auto px-4 py-12 text-muted-foreground">Carregando…</p>}>
        <SearchResults organizations={searchable} />
      </Suspense>
    </>
  );
}
