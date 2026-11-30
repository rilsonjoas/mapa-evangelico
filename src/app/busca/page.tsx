import { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/content/PageHero";
import SearchResults from "./SearchResults";

export const metadata: Metadata = {
  title: "Busca",
  description: "Pesquise denominações, projetos sociais, seminários, livros, podcasts e mais.",
  robots: { index: false, follow: true },
};

export default function BuscaPage() {
  return (
    <>
      <PageHero eyebrow="Pesquisar" title="Busca" subtitle="Procure em todas as prateleiras do Mapa." />
      <Suspense fallback={<p className="container mx-auto px-4 py-12 text-muted-foreground">Carregando…</p>}>
        <SearchResults />
      </Suspense>
    </>
  );
}
