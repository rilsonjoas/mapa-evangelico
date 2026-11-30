import { Metadata } from "next";
import { Suspense } from "react";
import SearchResults from "./SearchResults";

export const metadata: Metadata = {
  title: "Busca - Mapa Evangélico",
  description: "Pesquise denominações, projetos sociais, seminários, livros, podcasts e mais.",
  robots: { index: false, follow: true },
};

export default function BuscaPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground">Busca</h1>
        </div>
      </div>
      <Suspense fallback={<p className="container mx-auto px-4 py-12 text-muted-foreground">Carregando…</p>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
