import {
  BookOpen,
  Church,
  GraduationCap,
  HandHeart,
  Headphones,
  Landmark,
  LucideProps,
  Newspaper,
  Scroll,
} from "lucide-react";

const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  denominacoes: Church,
  "projetos-sociais": HandHeart,
  "confissoes-fe": Scroll,
  "organizacoes-paraeclesiasticas": Landmark,
  "revistas-academicas": Newspaper,
  "seminarios-faculdades": GraduationCap,
  livros: BookOpen,
  podcasts: Headphones,
};

export default function CategoryIcon({ categoryId, ...props }: { categoryId: string } & LucideProps) {
  const Icon = ICONS[categoryId] ?? BookOpen;
  return <Icon aria-hidden="true" {...props} />;
}
