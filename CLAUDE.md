# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is "Mapa Evangélico" - a Next.js application serving as a hub for evangelical organizations in Brazil. The application displays denominations, social projects, faith confessions, para-ecclesiastical associations, academic journals, and seminaries/colleges in a categorized portal format.

## Development Commands

Package manager is **pnpm** (`pnpm-lock.yaml`; run `corepack enable` once). Don't use npm/yarn, which would create a second lockfile.

- **Development server**: `pnpm dev` (uses Turbopack for faster builds)
- **Build**: `pnpm build` (uses Turbopack; also runs lint + type check, so lint errors fail the build)
- **Production server**: `pnpm start`
- **Lint**: `pnpm lint` (ESLint with Next.js TypeScript rules)
- **Dependency audit**: `pnpm audit` (`pnpm.overrides` in package.json pins patched transitive deps, e.g. Next's bundled postcss)

Source files use CRLF line endings.

## Architecture

### Core Structure
- **App Router**: Uses Next.js 15 App Router with TypeScript
- **Styling**: Tailwind CSS 4 with shadcn/ui components
- **UI Library**: Radix UI primitives with custom styling
- **Visual identity**: "Design Narniano" (same system as Bíblia na Arte / Gerador C. S. Lewis; guide in the owner's vault, "Identidade Visual - Guia Técnico (Código)"). Parchment/vinho/dourado palette as tokens in `src/app/globals.css`; no blue or orange. Light + dark ("Biblioteca à noite") via `next-themes`. Measure WCAG contrast when adding colors (gold on light backgrounds fails).
- **Fonts** (`next/font`, self-hosted): Cormorant Garamond for headings (`font-display`), EB Garamond for reading text (`font-serif`), Inter for UI (`font-sans`).
- **Concept "A Biblioteca"**: categories are shelves, items are books. Each category has a leather `tone` in `CONTENT_CATEGORIES`; items without an image render as a book cover (`OrganizationImage`). Shared pieces: `PageHero`, `.ornament-divider`, `.signature-italic`, `.capitular`, `.frame-arch`, `.shelf`.
- **Routing**: `src/app/[categoria]/page.tsx` and `src/app/[categoria]/[id]/page.tsx` are statically generated from `CONTENT_CATEGORIES` and `organizations` (`dynamicParams = false`, so unknown slugs 404). Static folders (`sobre`, `termos`, `busca`...) take precedence.
- **Security**: headers/CSP in `next.config.ts` (full CSP is report-only for now). AdSense only loads with `NEXT_PUBLIC_ADSENSE_CLIENT_ID` set and after cookie consent (`src/components/consent/`).
- **Layout**: Header/Footer layout with flexible main content area

### Key Components
- `src/components/content/CategorySection.tsx` - Displays organization categories
- `src/components/charts/BrazilMap.tsx` - Interactive Brazil map using Google Charts
- `src/components/navigation/Header.tsx` & `Footer.tsx` - Site navigation
- `src/components/ui/` - shadcn/ui component library

### Data Management
- `src/data/content-types.ts` - Type definitions and category configuration
- `src/data/organizations.ts` - Organization data
- `src/data/statistics.ts` - Statistical data for charts

### Content Categories
The application organizes content into 8 categories (defined in `CONTENT_CATEGORIES`):
1. Denominações (Denominations)
2. Projetos Sociais (Social Projects)  
3. Confissões de Fé (Faith Confessions)
4. Organizações Paraeclesiásticas (Para-ecclesiastical Organizations)
5. Revistas Acadêmicas (Academic Journals)
6. Seminários e Faculdades (Seminaries and Colleges)
7. Livros (Books)
8. Podcasts

### Configuration
- **shadcn/ui**: Configured in `components.json` with New York style
- **TypeScript**: Path aliases `@/*` point to `src/*`
- **ESLint**: Next.js core-web-vitals and TypeScript rules
- **Tailwind**: Version 4 with CSS variables enabled

### External Integrations
- Google Charts for Brazil map visualization
- Google AdSense integration (env-driven, consent-gated)
- Social media links and external organization websites