import Image from "next/image";
import { Organization } from "@/data/content-types";
import { cn } from "@/lib/utils";

interface OrganizationImageProps {
  organization: Organization;
  /** Cor de fundo do placeholder (classe Tailwind da categoria) */
  color?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

function initials(name: string) {
  const ignored = new Set(["de", "da", "do", "das", "dos", "e", "para", "o", "a"]);
  return name
    .split(/\s+/)
    .filter((word) => word && !ignored.has(word.toLowerCase()))
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join("");
}

/**
 * Imagem do item; sem `image` cadastrada, mostra as iniciais sobre a cor da categoria.
 * O contêiner pai precisa ter `position: relative` e tamanho definido.
 */
export default function OrganizationImage({
  organization,
  color = "bg-slate-500",
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority,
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
      className={cn(
        "absolute inset-0 flex items-center justify-center text-white/90",
        color,
        className
      )}
    >
      <span className="text-4xl font-bold tracking-wider">{initials(organization.name)}</span>
    </div>
  );
}
