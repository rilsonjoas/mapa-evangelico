import { Organization } from "@/data/content-types";

/** Minúsculas e sem acentos, para comparar "Confissões" com "confissoes". */
export function normalize(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/**
 * Retorna os itens que contêm todas as palavras da busca no nome, descrição ou
 * localização. Itens com a busca no nome aparecem primeiro.
 */
export function searchOrganizations(items: Organization[], query: string): Organization[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return items
    .map((item) => {
      const name = normalize(item.name);
      const haystack = `${name} ${normalize(item.description)} ${normalize(item.location ?? "")}`;
      if (!terms.every((term) => haystack.includes(term))) return null;
      const score = terms.filter((term) => name.includes(term)).length;
      return { item, score };
    })
    .filter((result): result is { item: Organization; score: number } => result !== null)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name, "pt-BR"))
    .map((result) => result.item);
}
