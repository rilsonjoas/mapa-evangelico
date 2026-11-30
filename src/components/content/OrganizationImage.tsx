import Image from "next/image";
import { Organization } from "@/data/content-types";
import { cn } from "@/lib/utils";

interface OrganizationImageProps {
  organization: Organization;
  /** Tom de couro da categoria (hex) */
  tone?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** "sm" para miniaturas (ex.: resultados de busca) */
  size?: "md" | "sm";
}

function initials(name: string) {
  const ignored = new Set(["de", "da", "do", "das", "dos", "e", "para", "o", "a", "the", "of", "for"]);
  return name
    .split(/\s+/)
    .filter((word) => word && !ignored.has(word.toLowerCase()))
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join("");
}

/**
 * Imagem do item. Sem `image` cadastrada, desenha uma capa de livro em couro
 * na cor da categoria, com as iniciais gravadas em dourado (conceito "A Biblioteca").
 * O contêiner pai precisa ter `position: relative` e tamanho definido.
 */
export default function OrganizationImage({
  organization,
  tone,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority,
  size = "md",
}: OrganizationImageProps) {
  if (organization.image) {
    return (
      <Image
        src={organization.image}
        alt={organization.name}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn("book-cover", size === "sm" && "gap-1 after:!inset-1.5", className)}
      style={{ "--tone": tone } as React.CSSProperties}
    >
      {size === "md" && <span className="text-[0.65rem] tracking-[0.5em] text-dourado">✦</span>}
      <span className={cn("font-display font-semibold tracking-wide", size === "md" ? "text-5xl" : "text-2xl")}>
        {initials(organization.name)}
      </span>
      <span className={cn("h-px bg-dourado/70", size === "md" ? "w-10" : "w-5")} />
    </div>
  );
}
