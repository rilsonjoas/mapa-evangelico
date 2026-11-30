import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { CONTENT_CATEGORIES } from "@/data/content-types";
import CookiePreferencesLink from "@/components/consent/CookiePreferencesLink";

// Preencha `href` com a URL real de cada perfil; links vazios não são exibidos.
const SOCIAL_LINKS: { name: string; href: string }[] = [
  { name: "Instagram", href: "" },
  { name: "YouTube", href: "" },
  { name: "Telegram", href: "" },
];

// Projetos irmãos do cluster "A Biblioteca" (mesmo rodapé dos outros sites)
const CLUSTER_LINKS = [
  { label: "Narniano", href: "https://narniano.com" },
  { label: "Bíblia na Arte", href: "https://biblianaarte.narniano.com" },
  { label: "Scriptorium Divinum", href: "https://scriptorium.narniano.com" },
  { label: "Lecionário", href: "https://lecionario.narniano.com" },
  { label: "Citações de C. S. Lewis", href: "https://cslewis.narniano.com" },
];

export default function Footer() {
  const socialLinks = SOCIAL_LINKS.filter((social) => social.href);

  return (
    <footer className="texture-paper mt-auto border-t border-border bg-secondary/60">
      <div className="container mx-auto px-4 pb-10 pt-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image src="/logomarca.svg" alt="" width={36} height={36} className="h-9 w-9" />
              <span className="font-display text-2xl font-semibold text-foreground">
                Mapa <span className="signature-italic font-medium">Evangélico</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm font-serif text-[1.05rem] leading-relaxed text-muted-foreground">
              O mosaico da fé evangélica brasileira: unidade no essencial, diversidade no resto.
            </p>
            {socialLinks.length > 0 && (
              <ul className="mt-4 flex gap-4 text-sm">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer" className="link-classic">
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Categorias" className="md:col-span-5">
            <h2 className="eyebrow mb-4">Estante</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {CONTENT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/${category.slug}`}
                    className="text-foreground/80 transition-colors hover:text-primary"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="eyebrow mb-4">Contato</h2>
            <a
              href="mailto:contato@mapaevangelico.com.br"
              className="inline-flex items-center gap-2 text-sm text-foreground/80 transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4 text-ornament" aria-hidden="true" />
              contato@mapaevangelico.com.br
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              Conhece uma organização que deveria estar aqui?
            </p>
            <Link
              href="/recomendacoes"
              className="mt-4 inline-flex items-center rounded-md border border-primary/30 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Envie uma recomendação
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-2.5 text-center">
          <span className="eyebrow">Conheça também</span>
          <nav aria-label="Outros projetos do cluster A Biblioteca">
            <ul className="flex flex-wrap items-baseline justify-center gap-y-1.5 text-xs text-foreground/80">
              {CLUSTER_LINKS.map((link, index) => (
                <Fragment key={link.href}>
                  {index > 0 && (
                    <li aria-hidden="true" className="mx-2.5 text-ornament">
                      ✦
                    </li>
                  )}
                  <li>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-1 underline-offset-2 transition-colors hover:decoration-2 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                </Fragment>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Mapa Evangélico</p>
          <div className="flex gap-5">
            <Link href="/sobre" className="transition-colors hover:text-foreground">Sobre</Link>
            <Link href="/criterios" className="transition-colors hover:text-foreground">Critérios</Link>
            <Link href="/termos" className="transition-colors hover:text-foreground">Termos de Uso</Link>
            <Link href="/privacidade" className="transition-colors hover:text-foreground">Privacidade</Link>
            <CookiePreferencesLink className="transition-colors hover:text-foreground" />
          </div>
        </div>
      </div>
    </footer>
  );
}
