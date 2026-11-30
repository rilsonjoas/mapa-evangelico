import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/** Cabeçalho das páginas internas: rótulo em caps, título em Cormorant, itálico-assinatura e ornamento. */
export default function PageHero({ eyebrow, title, subtitle, children, className }: PageHeroProps) {
  return (
    <section className={cn("bg-pergaminho texture-paper border-b border-border", className)}>
      <div className="container mx-auto px-4 py-14 text-center sm:py-20 animate-fade-up">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="mx-auto max-w-3xl text-4xl text-foreground sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && (
          <p className="signature-italic mx-auto mt-5 max-w-2xl text-xl sm:text-2xl">{subtitle}</p>
        )}
        <div className="ornament-divider mt-8 text-sm" aria-hidden="true">
          ✦
        </div>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
