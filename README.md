
# Mapa Evangélico

Portal que serve de hub para as organizações evangélicas do Brasil. O objetivo é apresentar, de forma clara e acessível, a diversidade e unidade do cristianismo evangélico brasileiro, com informações sobre denominações, projetos sociais, missões, documentos históricos, cultura, academia e muito mais.

---

## Público-alvo
- Cristãos e não-cristãos interessados em entender o cristianismo no Brasil
- Pesquisadores, estudantes, curiosos, líderes religiosos

## Estrutura do Projeto
- **Next.js** com TypeScript
- **Tailwind CSS** para estilização
- **shadcn/ui** para componentes visuais
- **Identidade visual**: Design Narniano (o mesmo da Bíblia na Arte), com paleta de pergaminho, vinho e dourado, fontes Cormorant Garamond, EB Garamond e Inter, e temas claro e escuro
- **Conceito "A Biblioteca"**: cada categoria é uma prateleira e cada organização um livro
- **SEO** e acessibilidade (contraste WCAG AA medido, link para pular ao conteúdo, foco visível)

## Funcionalidades Implementadas
- Página inicial com categorias em formato de biblioteca/prateleiras
- Listagem de denominações, organizações paraeclesiásticas, projetos sociais, podcasts, revistas acadêmicas, seminários/faculdades, livros, recomendações, confissões de fé
- Botões "Ver todas as..." para cada categoria
- Páginas exclusivas para cada categoria
- Página individual para cada elemento (com descrição, links, imagem)
- Footer e Header personalizados com logomarca e links sociais
- Favicon e ícones compatíveis com todos navegadores
- Botão de envio de recomendações destacado no footer
- Termos de Uso e Política de Privacidade
- Busca simples por nome, descrição e localização (`/busca`)
- `sitemap.xml`, `robots.txt` e manifest gerados automaticamente
- Banner de consentimento de cookies (LGPD) controlando o AdSense
- Headers de segurança (CSP, HSTS, X-Frame-Options etc.) em `next.config.ts`

## Funcionalidades a Implementar
- **Catálogo:** verificar e publicar mais entidades (meta do primeiro lote: 50, estratificado por tipo, região e tradição)
- **Confissões de fé:** coleção em `catalogo/confissoes/` (adiada por decisão de escopo; ver pendências)
- Página de história do protestantismo no Brasil
- Busca avançada com filtros (tipo, UF, tradição), quando o catálogo crescer

## Estado do catálogo (01/12/2026)

9 organizações: 2 publicadas (Igreja Presbiteriana do Brasil e Pella Bethânia) e 7 candidatas. Verificado com `pnpm catalogo:validar`. A ficha da Editora Ultimato está em reconferência e ainda não entrou. Mais detalhes em [`docs/ROADMAP.md`](docs/ROADMAP.md), decisões em [`docs/DECISOES.md`](docs/DECISOES.md).

## Pendências que dependem de decisão
- **Anúncios:** AdSense e Amazon estão no código, inativos. Decidir se ficam ou saem (se ativar o AdSense, revisar antes a CSP em `next.config.ts`).
- **Cluster "A Biblioteca":** decidir se o Mapa entra; o rodapé "Conheça também" já liga os projetos.
- **Publicação:** hospedagem (VPS ou Vercel; os registros divergem, ver `docs/DECISOES.md`) e domínio.
- **Confissões:** a IPB adota a Confissão de Fé de Westminster (fonte: Manual Presbiteriano 2019, Arts. 1º, 139 e 142, e resoluções do SC/IPB). Falta fonte para o ano exigido pelo esquema e a decisão de quando exibir a coleção.
- **Candidatas:** Aliança Cristã Evangélica Brasileira, CGADB, IEADAM, IBDR, SEPAL, Visão Mundial Brasil e Portas Abertas (a pendência de cada uma está no respectivo arquivo de `catalogo/organizacoes/`). Portas Abertas tem CNPJ, mas falta fonte própria declarando a fé evangélica.

## Como rodar o projeto

O projeto usa **pnpm** (há um `pnpm-lock.yaml`). Com Node 20+:

```bash
corepack enable          # uma vez só: ativa o pnpm que vem com o Node
pnpm install
pnpm dev                 # desenvolvimento em http://localhost:3000
pnpm lint                # ESLint
pnpm build && pnpm start # build e servidor de produção, para testar como no ar
pnpm audit               # checar vulnerabilidades nas dependências
pnpm test                # testes (Vitest)
pnpm typecheck           # checagem de tipos
pnpm catalogo:validar    # valida o catálogo
pnpm test:e2e            # testes de ponta a ponta (Playwright, usa o Edge no Windows)
pnpm mapa:gerar          # regenera os dados do mapa a partir das APIs do IBGE
# o CI roda validação, lint, tipos, testes, build e E2E a cada push
```

### Variáveis de ambiente (opcionais)

Crie um `.env.local` na raiz se precisar:

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública usada no sitemap e metadados (padrão: `https://mapaevangelico.com.br`) |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | ID do AdSense (`ca-pub-...`). Sem ele, nenhum anúncio nem banner de cookies aparece |
| `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG` | Tag de afiliado da Amazon |

## Estrutura de Pastas
- `src/app/` - páginas principais
  - `[categoria]/` - página de cada categoria (gerada a partir de `CONTENT_CATEGORIES`)
  - `[categoria]/[id]/` - página individual de cada item
- `src/components/` - componentes visuais
- `catalogo/organizacoes/` - uma ficha JSON por organização, validada por Zod (`src/lib/catalogo/schema.ts`). Só fichas `publicada` aparecem no site, e publicar exige CNPJ ativo, vínculo evangélico declarado pela própria entidade, fontes e `verificadoEm` (ver `/criterios`)
- `src/data/` - categorias, estatísticas e a ponte entre o catálogo e as páginas
- `src/lib/` - utilitários (busca, consentimento, configuração do site)
- `public/` - imagens, ícones, favicon, logomarca

## Roadmap resumido
- [x] Planejamento estratégico, escopo, público-alvo, marca
- [x] Identidade visual (Design Narniano) e temas claro e escuro
- [x] Estrutura jurídica e política de privacidade
- [x] Rotas por categoria e página de cada entidade, busca, sitemap
- [x] Catálogo validado (Zod), testes unitários e E2E, CI e página de critérios
- [x] Mapa por estado com dados oficiais do Censo 2022
- [x] Segurança: dependências sem vulnerabilidades, headers e CSP aplicada
- [ ] Primeiro lote de 50 entidades verificadas
- [ ] Confissões de fé e história do protestantismo
- [ ] Publicação (hospedagem, domínio) e lançamento

## Licença
Projeto aberto para colaboração. Direitos autorais e política de uso definidos nos Termos de Uso e Política de Privacidade.
