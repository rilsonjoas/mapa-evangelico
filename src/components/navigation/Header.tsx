"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { CONTENT_CATEGORIES } from "@/data/content-types";
import ThemeToggle from "@/components/theme/ThemeToggle";
import CategoryIcon from "@/components/content/CategoryIcon";
import { cn } from "@/lib/utils";

const PRIMARY_LINKS = [
  { href: "/denominacoes", label: "Denominações" },
  { href: "/projetos-sociais", label: "Projetos sociais" },
  { href: "/organizacoes-paraeclesiasticas", label: "Organizações" },
  { href: "/sobre", label: "Sobre" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Fecha o menu móvel ao trocar de página
  useEffect(() => setIsMenuOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>

      <div className="container mx-auto px-4">
        <nav aria-label="Principal" className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Image src="/logomarca.svg" alt="" width={32} height={32} className="h-8 w-8" priority />
            <span className="font-display text-[1.45rem] font-semibold leading-none tracking-tight text-foreground">
              Mapa <span className="signature-italic font-medium">Evangélico</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                  "after:absolute after:inset-x-3 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-ornament after:transition-transform after:duration-300 hover:after:scale-x-100",
                  isActive(pathname, link.href) ? "text-primary after:scale-x-100" : "text-foreground/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <form action="/busca" method="get" role="search" className="hidden md:block">
              <label className="flex w-56 items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-sm text-muted-foreground shadow-inner transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30 xl:w-64">
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">Buscar no Mapa Evangélico</span>
                <input
                  type="search"
                  name="q"
                  required
                  maxLength={100}
                  placeholder="Buscar organizações..."
                  className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </label>
            </form>
            <Link
              href="/busca"
              aria-label="Buscar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent lg:hidden"
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
              aria-controls="menu-movel"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {isMenuOpen && (
        <div id="menu-movel" className="border-t border-border bg-background lg:hidden">
          <div className="container mx-auto px-4 py-4">
            <p className="eyebrow mb-2 px-3">Estante</p>
            <ul className="grid gap-0.5 sm:grid-cols-2">
              {CONTENT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/${category.slug}`}
                    aria-current={isActive(pathname, `/${category.slug}`) ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent",
                      isActive(pathname, `/${category.slug}`) && "bg-accent text-primary"
                    )}
                  >
                    <CategoryIcon categoryId={category.id} className="h-4 w-4 text-muted-foreground" />
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-4 border-t border-border px-3 pt-3 text-sm">
              <Link href="/sobre" className="link-classic">Sobre</Link>
              <Link href="/recomendacoes" className="link-classic">Enviar recomendação</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
