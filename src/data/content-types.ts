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
}

export interface ContentCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon?: string;
  color?: string;
  /** Classes Tailwind do gradiente do topo da página da categoria */
  heroGradient?: string;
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
    color: "bg-blue-500",
    heroGradient: "from-blue-50 to-cyan-50",
  },
  {
    id: "projetos-sociais",
    name: "Projetos Sociais",
    slug: "projetos-sociais",
    description: "Iniciativas sociais e de impacto comunitário",
    color: "bg-green-500",
    heroGradient: "from-green-50 to-emerald-50",
  },
  {
    id: "confissoes-fe",
    name: "Confissões de Fé",
    slug: "confissoes-fe",
    description: "Documentos e declarações doutrinárias fundamentais",
    color: "bg-purple-500",
    heroGradient: "from-purple-50 to-violet-50",
  },
  {
    id: "organizacoes-paraeclesiasticas",
    name: "Organizações Paraeclesiásticas",
    slug: "organizacoes-paraeclesiasticas",
    description: "Organizações que apoiam e complementam o trabalho da igreja",
    color: "bg-orange-500",
    heroGradient: "from-orange-50 to-amber-50",
  },
  {
    id: "revistas-academicas",
    name: "Revistas Acadêmicas",
    slug: "revistas-academicas",
    description: "Publicações acadêmicas e científicas",
    color: "bg-red-500",
    heroGradient: "from-red-50 to-pink-50",
  },
  {
    id: "seminarios-faculdades",
    name: "Seminários e Faculdades",
    slug: "seminarios-faculdades",
    description: "Instituições de ensino teológico e superior",
    color: "bg-indigo-500",
    heroGradient: "from-indigo-50 to-blue-50",
  },
  {
    id: "livros",
    name: "Livros",
    slug: "livros",
    description: "Livros recomendados para crescimento espiritual e intelectual",
    color: "bg-emerald-500",
    heroGradient: "from-emerald-50 to-green-50",
  },
  {
    id: "podcasts",
    name: "Podcasts",
    slug: "podcasts",
    description: "Podcasts evangélicos para edificação e aprendizado",
    color: "bg-pink-500",
    heroGradient: "from-pink-50 to-rose-50",
  },
];