import "server-only";
import type { Organization } from "./content-types";
import { carregarCatalogo, publicadas } from "@/lib/catalogo/carregar";
import type { Tipo } from "@/lib/catalogo/schema";

/**
 * Ponte entre o catálogo (`catalogo/`, validado por Zod) e as páginas, que usam
 * `Organization`. Só entidades PUBLICADAS chegam ao site; candidatas ficam de fora.
 * Lê arquivos do disco, por isso é só de servidor: componentes de cliente recebem
 * os dados por props.
 */
export const CATEGORIA_POR_TIPO: Record<Tipo, string> = {
  denominacao: "denominacoes",
  paraeclesiastica: "organizacoes-paraeclesiasticas",
  social: "projetos-sociais",
  educacao: "seminarios-faculdades",
  publicacao: "revistas-academicas",
};

const catalogo = carregarCatalogo();

if (catalogo.erros.length > 0) {
  throw new Error(`Catálogo inválido:\n - ${catalogo.erros.join("\n - ")}`);
}

export const organizations: Organization[] = publicadas(catalogo)
  .map((o) => ({
    id: o.id,
    name: o.nome,
    description: o.descricao,
    website: o.siteOficial,
    socialMedia: [],
    category: CATEGORIA_POR_TIPO[o.tipo],
    foundedYear: o.anoFundacao,
    location: o.ufs.length > 4 ? "Atuação nacional" : o.ufs.join(", "),
    catalog: {
      cnpj: o.cnpj,
      tradicao: o.tradicao,
      areas: o.areas,
      ufs: o.ufs,
      vinculo: o.vinculo,
      fontes: o.fontes,
      verificadoEm: o.verificadoEm,
    },
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

export const catalogStats = {
  publicadas: organizations.length,
  candidatas: catalogo.organizacoes.length - organizations.length,
};

export function getOrganizationsByCategory(categoryId: string): Organization[] {
  return organizations.filter((org) => org.category === categoryId);
}

export function getOrganization(categoryId: string, id: string): Organization | undefined {
  return organizations.find((org) => org.category === categoryId && org.id === id);
}
