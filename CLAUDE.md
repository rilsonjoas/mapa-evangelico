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
- **Tests / types / catalog**: `pnpm test` (Vitest, `src/**/*.test.ts`), `pnpm test:e2e` (Playwright in `e2e/`, builds into `.next-e2e` and serves on port 3200; uses installed Edge on Windows), `pnpm typecheck`, `pnpm catalogo:validar`. All run in `.github/workflows/ci.yml`. E2E fails on any console error or CSP violation.
- **Verification build without breaking a running `pnpm dev`**: `NEXT_DIST_DIR=.next-verify pnpm build`, then `git checkout -- tsconfig.json`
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
- **Security**: headers and an enforced CSP in `next.config.ts` (no third-party scripts besides the inactive AdSense; adding any external resource requires updating the CSP, and enabling AdSense requires a report-only pass first, see the comment there). AdSense only loads with `NEXT_PUBLIC_ADSENSE_CLIENT_ID` set and after cookie consent (`src/components/consent/`).
- **Layout**: Header/Footer layout with flexible main content area

### Key Components
- `src/components/content/CategorySection.tsx` - Displays organization categories
- `src/components/charts/BrazilMap.tsx` - Server-rendered SVG choropleth (no JS). Data and paths in the generated `src/data/mapa-ufs.ts`; regenerate with `pnpm mapa:gerar` (IBGE malhas API + Census 2022 SIDRA table 10183). Never hand-edit the numbers.
- `src/components/navigation/Header.tsx` & `Footer.tsx` - Site navigation
- `src/components/ui/` - shadcn/ui component library

### Data Management
- `src/data/content-types.ts` - Type definitions and category configuration
- `catalogo/organizacoes/*.json` - the catalog (source of truth). One file per entity, file name = id. Schema in `src/lib/catalogo/schema.ts` (Zod): `candidata` (needs `pendencia`, not shown) or `publicada` (needs valid CNPJ, https site, `vinculo` with own-entity source, `fontes`, `verificadoEm`). Validate with `pnpm catalogo:validar`; tests in `src/lib/catalogo/catalogo.test.ts`.
- `src/data/organizations.ts` - server-only bridge (`import "server-only"`, reads disk): maps published entries to `Organization`. Client components must receive data via props.
- **Pending decision (30/11/2026; the Windows clone holding the implementation was deleted, so it must be redone):** CNPJ becomes optional for publishing (own-entity source declaring the evangelical link is what counts). Until the schema changes, `publicada` still requires a valid CNPJ. See `docs/DECISOES.md`.
- Verify CNPJs against the Receita (BrasilAPI `https://brasilapi.com.br/api/cnpj/v1/<digits>`) and check that the razão social matches. A CNPJ printed on an entity site can belong to someone else (donation instructions).
- `src/data/statistics.ts` - Statistical data for charts

### Content Categories
The application organizes content into 6 categories (`CONTENT_CATEGORIES`). Catalog `tipo` maps to them in `CATEGORIA_POR_TIPO` (`src/data/organizations.ts`). Books and podcasts were dropped (scope decision of 2026-11-03); scope is Brazil only.
1. Denominações (`denominacao`)
2. Projetos Sociais (`social`)
3. Confissões de Fé (separate collection `catalogo/confissoes/`, not yet shown)
4. Organizações Paraeclesiásticas (`paraeclesiastica`)
5. Revistas Acadêmicas (`publicacao`)
6. Seminários e Faculdades (`educacao`)

### Configuration
- **shadcn/ui**: Configured in `components.json` with New York style
- **TypeScript**: Path aliases `@/*` point to `src/*`
- **ESLint**: Next.js core-web-vitals and TypeScript rules
- **Tailwind**: Version 4 with CSS variables enabled

### External Integrations
- IBGE public APIs (only at generation time, via `pnpm mapa:gerar`)
- Google AdSense integration (env-driven, consent-gated)
- Social media links and external organization websites