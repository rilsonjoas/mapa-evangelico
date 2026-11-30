export interface SocialMedia {
  platform: string;
  url: string;
}

export interface Organization {
  id: string;
  name: string;
  description: string;
  website?: string;
  email?: string;
  socialMedia: SocialMedia[];
  image?: string;
  category: string;
  foundedYear?: number;
  location?: string;
  /** Dados de verificação vindos do catálogo (ver src/lib/catalogo/schema.ts) */
  catalog?: {
    cnpj: string;
    tradicao: string;
    areas: string[];
    ufs: string[];
    vinculo: { descricao: string; fonte: CatalogSource };
    fontes: CatalogSource[];
    verificadoEm: string;
  };
}

export interface CatalogSource {
  titulo: string;
  url: string;
  acessadoEm: string;
}

export interface ContentCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Tom de "couro" da capa dos livros desta categoria (paleta Narniana, escuro o
   *  bastante para o texto creme #F4EFE1 por cima passar de 4.5:1). */
  tone: string;
  /** Texto do link "ver todos", com o gênero e número certos */
  viewAllLabel: string;
}

export function getCategory(slug: string): ContentCategory | undefined {
  return CONTENT_CATEGORIES.find((category) => category.slug === slug);
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image?: string;
  author?: string;
  publishedAt: Date;
  category: string;
  tags: string[];
  externalUrl?: string;
}

export const CONTENT_CATEGORIES: ContentCategory[] = [
  {
    id: "denominacoes",
    name: "Denominações",
    slug: "denominacoes",
    description: "Principais denominações evangélicas do Brasil",
    tone: "#4b2e39", // vinho
    viewAllLabel: "Ver todas as denominações",
  },
  {
    id: "projetos-sociais",
    name: "Projetos Sociais",
    slug: "projetos-sociais",
    description: "Iniciativas sociais e de impacto comunitário",
    tone: "#4a5a40", // oliva escura
    viewAllLabel: "Ver todos os projetos",
  },
  {
    id: "confissoes-fe",
    name: "Confissões de Fé",
    slug: "confissoes-fe",
    description: "Documentos e declarações doutrinárias fundamentais",
    tone: "#7a4e2d", // canela
    viewAllLabel: "Ver todas as confissões",
  },
  {
    id: "organizacoes-paraeclesiasticas",
    name: "Organizações Paraeclesiásticas",
    slug: "organizacoes-paraeclesiasticas",
    description: "Organizações que apoiam e complementam o trabalho da igreja",
    tone: "#3d4b59", // ardósia escura
    viewAllLabel: "Ver todas as organizações",
  },
  {
    id: "revistas-academicas",
    name: "Revistas Acadêmicas",
    slug: "revistas-academicas",
    description: "Publicações acadêmicas e científicas",
    tone: "#4c3b6e", // nebulosa
    viewAllLabel: "Ver todas as revistas",
  },
  {
    id: "seminarios-faculdades",
    name: "Seminários e Faculdades",
    slug: "seminarios-faculdades",
    description: "Instituições de ensino teológico e superior",
    tone: "#262b45", // espaço profundo
    viewAllLabel: "Ver todos os seminários e faculdades",
  },
];
