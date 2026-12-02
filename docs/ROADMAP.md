# ROADMAP — Mapa Evangélico

Atualizado em 01/12/2026.

Este roadmap segue o Padrão de Engenharia (P0–P9), mantido em `hetzner-infra/PADRAO-DE-ENGENHARIA.md` no workspace local. O padrão é a fonte única do que significa qualidade profissional; aqui ficam apenas o estado e as pendências deste projeto.

## Estado atual

Atualizado em 01/12/2026, depois de sincronizar a cópia local com o `origin/main` (`195b681`, de 30/11/2026).

- Catálogo validado por Zod em `catalogo/organizacoes/*.json`.
- `pnpm catalogo:validar` no repositório: 9 organizações, 2 publicadas (IPB, Pella Bethânia) e 7 candidatas. Na cópia local, com a ficha da Ultimato ainda sem commit: 10, 3 publicadas.
- A ficha da Editora Ultimato (verificada em 12/11/2026) existe só na cópia local, sem commit, e precisa ser reconferida antes de entrar no GitHub. As demais estão no `origin/main`.
- Rotas por categoria e ficha (`/{categoria}`, `/{categoria}/{id}`), busca (`/busca`), `/criterios`, sitemap, robots, manifest e imagens Open Graph.
- Visual: Design Narniano, conceito "A Biblioteca", temas claro e escuro.
- Mapa do Brasil em SVG próprio, gerado por `pnpm mapa:gerar` com dados do Censo 2022 (SIDRA 10183). Os percentuais antigos, sem fonte, foram removidos.
- Segurança: Next 15.5.29, `pnpm audit` sem vulnerabilidades, headers de segurança e CSP aplicada (bloqueando).
- Testes: 24 de Vitest e testes E2E com Playwright, todos rodando no CI. Último CI verde: `195b681`.
- Decisões editoriais em [`DECISOES.md`](DECISOES.md); triagem do lote 50 em [`TRIAGEM-LOTE-50.md`](TRIAGEM-LOTE-50.md).

### Trabalho do Windows: perdido

O clone do Windows (`~/Documents/mapa-evangelico`) foi deletado e o que não estava no GitHub não existe mais. Perdeu-se o catálogo ampliado de 30/11/2026 (15 publicadas, commit `10606cf`) e a mudança do esquema que tornava o CNPJ opcional. O que sobrou está na nota do vault (`Mapa Evangélico`, seção de 30/11/2026): os nomes das 15 publicadas, as 8 candidatas com suas pendências e as decisões. As fichas, com fontes e datas, **precisam ser refeitas**: nada da nota vale como verificado. O esquema segue exigindo CNPJ até a decisão ser reaplicada no código.

## Fases P0–P9

| Fase | Estado | Pendências |
|---|---|---|
| P0 Segurança | pronto | CSP bloqueando, headers, `pnpm audit` limpo. Falta varredura de segredos no histórico. |
| P1 Infra & Deploy | pendente | Plataforma em aberto (ver conflito em [`DECISOES.md`](DECISOES.md)). Faltam domínio, variáveis e teste de rollback. [`DEPLOY.md`](DEPLOY.md) descreve a Vercel. |
| P2 Saúde & Resiliência | pendente | Definir health check, logs e encerramento gracioso conforme a plataforma. |
| P3 CI/CD | pronto | Pipeline cobre catálogo, lint, tipos, testes, build e E2E. Proteção de `main` ainda a definir. |
| P4 Testes | parcial | Vitest (24) e Playwright E2E no CI; E2E falha com qualquer erro de console ou violação de CSP. |
| P5 Monitoramento & Logs | pendente | Definir ferramenta e retenção quando houver deploy. |
| P6 Backups & Recuperação | pendente | Catálogo vive no Git; definir backup de ambiente e segredos no deploy. |
| P7 UI/UX, acessibilidade e SEO | parcial | Contraste WCAG AA medido, link para pular ao conteúdo, foco visível, sitemap e OG prontos; falta axe e validação em produção. |
| P8 Funcionalidades | parcial | Catálogo, categorias, ficha, busca e mapa prontos. Faltam filtros (tipo, UF, tradição) e confissões de fé. |
| P9 Documentação | parcial | `README.md`, `CLAUDE.md`, este roadmap, decisões, triagem e deploy atualizados em 01/12/2026. Nota do vault alinhada em 01/12/2026. |

## Próximas tarefas de implementação

1. Reaplicar a decisão de CNPJ opcional no esquema e refazer as fichas perdidas, uma a uma, abrindo as fontes (ver "Trabalho do Windows: perdido").
2. Verificar as candidatas restantes e as marcadas como "manter" na triagem, em lotes de 5 a 10. O Nordeste é o ponto fraco: Diaconia, MEPB, STBNB e Seminário Presbiteriano do Norte não têm site oficial legível.
3. Revisão de acessibilidade com axe e navegador real.
4. Filtros na busca quando o catálogo crescer.
5. Escolher plataforma, domínio, variáveis e rollback.
6. Decidir o destino de AdSense e Amazon (no código, inativos).

## Trilha de conteúdo (separada)

1. Triagem do lote de 50: concluída em 12/11/2026, sem verificação.
2. Verificação de CNPJ, vínculo evangélico e fonte da própria entidade nas 26 marcadas como “manter”.
3. Publicação em lotes pequenos, com `verificadoEm`.
4. Segunda triagem das 19 marcadas como “pesquisar mais”.
5. Revisão de duplicidades (mantenedora × mantida) antes de publicar.

## Decisões

As decisões de 12/11/2026 e 30/11/2026 estão em [`DECISOES.md`](DECISOES.md).

## Pendências abertas

- Plataforma de hospedagem e domínio.
- Verificação das candidatas.
- Refazer as fichas e a mudança de esquema perdidas com o clone do Windows.
- AdSense e Amazon: manter inativos ou remover.
- Entrada do Mapa no cluster "A Biblioteca".
