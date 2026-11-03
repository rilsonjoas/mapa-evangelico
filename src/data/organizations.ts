import type { Organization } from "./content-types";
import { carregarCatalogo, publicadas } from "@/lib/catalogo/carregar";
import type { Tipo } from "@/lib/catalogo/schema";

/**
 * Camada de compatibilidade: as páginas ainda consomem o formato antigo
 * (`Organization` com `category`). A fonte real é `catalogo/` (validada por Zod).
 * Só entidades PUBLICADAS chegam ao site; candidatas ficam de fora.
 */
const CATEGORIA_POR_TIPO: Record<Tipo, string> = {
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

export const organizations: Organization[] = publicadas(catalogo).map((o) => ({
  id: o.id,
  name: o.nome,
  description: o.descricao,
  website: o.siteOficial,
  socialMedia: [],
  category: CATEGORIA_POR_TIPO[o.tipo],
  foundedYear: o.anoFundacao,
  location: o.ufs.join(", "),
}));
