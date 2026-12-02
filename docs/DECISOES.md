# Decisões do Mapa Evangélico

Atualizado em 01/12/2026.

Este arquivo registra as decisões editoriais e operacionais tomadas depois da
retomada do projeto. A fonte de verdade das entidades continua sendo
`catalogo/organizacoes/*.json`; aqui ficam as regras que explicam por que uma
entidade entra, fica como candidata ou é descartada.

## Decisões de 12/11/2026

- **Lote 50:** fazer triagem, não aprovação em bloco. A triagem está em
  [`TRIAGEM-LOTE-50.md`](TRIAGEM-LOTE-50.md). Triagem não é verificação e não
  publica nada.
- **Escopo de “evangélico”:** recorte restrito, com foco em denominações
  protestantes históricas e pentecostais clássicas. Isso revê a decisão de
  03/11/2026, que previa incluir neopentecostais sem filtro teológico.
  Neopentecostais ficam fora desta fase.
- **Assembleia de Deus:** uma ficha por convenção, com CNPJ próprio. A
  candidata genérica “Assembleia de Deus” foi removida. Entram como candidatas
  a CGADB e a IEADAM.
- **Organizações internacionais:** incluir somente a entidade brasileira, com
  CNPJ e fonte brasileiros. A matriz internacional fica fora. “Visão Mundial”
  passa a se chamar “Visão Mundial Brasil” no catálogo.
- **Mantenedora × mantida:** uma ficha por CNPJ. Se mantenedora e mantida
  tiverem CNPJs distintos e relevância pública própria, entram as duas, com
  relação explícita. Se a mantenedora for apenas administrativa, entra só a
  mantida.
- **Redes e programas:** RENAS, CADI e Fundo IELB não entram como ficha própria
  nesta fase. Podem aparecer como relação dentro de outras fichas.
- **Verificação:** manual. Para publicar, são obrigatórios CNPJ ativo, fonte da
  própria entidade declarando o vínculo evangélico e `verificadoEm`. Quem não
  cumprir fica como candidata.
- **Publicidade e analytics:** sem anúncios e sem analytics na primeira versão.
  A política de privacidade deve continuar refletindo isso.
- **Hospedagem:** Vercel. Domínio, variáveis de ambiente e caminho de rollback
  ainda precisam ser definidos.
- **Mapa e busca:** implementar somente depois de haver entidades publicadas.
  O mapa usará contagem de organizações por UF, nunca percentuais sem fonte.

## Decisões de 30/11/2026

Registradas na nota do vault (`Mapa Evangélico`, seção de 30/11/2026), tomadas na sessão do clone do Windows. **Não estão no código do GitHub**: o clone do Windows foi deletado e o esquema continua exigindo CNPJ para publicar. As decisões valem; a implementação precisa ser refeita.

- **CNPJ passou a ser opcional.** Para publicar: site oficial, fonte da própria entidade declarando a fé evangélica ou o vínculo, fontes e `verificadoEm`. "Cristã" sozinho não basta (vale para IBDR, Visão Mundial Brasil e Portas Abertas). Isso revê a regra de 12/11/2026 ("CNPJ ativo obrigatório").
- **Interpretação aplicada:** denominações que se declaram de tradição incluída no escopo (ex.: "denominação protestante metodista", "órgão máximo da denominação batista") entram. Filiação declarada a entidade evangélica conta como vínculo (SEPAL, Ultimato).
- **Anúncios:** AdSense e Amazon ficam no código, inativos. Pendência.
- **Cluster "A Biblioteca":** entrada pendente; o rodapé "Conheça também" já liga os projetos.
- **Confissões de fé:** continuam adiadas.
- **Mapa:** passou a existir, com dados do Censo 2022 (SIDRA 10183) e SVG próprio. Isso revê a decisão de 12/11/2026 de só fazer o mapa depois de haver entidades publicadas, e a regra "contagem por UF, nunca percentuais": o mapa mostra o percentual de evangélicos do Censo, com fonte.

## Conflito a resolver: hospedagem

- 03/11/2026 (decisões do grill): hospedagem no VPS, como o resto do cluster.
- 12/11/2026 (este arquivo): Vercel. [`DEPLOY.md`](DEPLOY.md) descreve a Vercel.

Os dois registros não podem valer ao mesmo tempo. Decidir antes de qualquer deploy.

## Estado do catálogo em 01/12/2026 (cópia local)

- Repositório: 9 organizações, 2 publicadas (IPB, Pella Bethânia) e 7 candidatas. Cópia local, com a Ultimato sem commit: 10 e 3.
- A Editora Ultimato veio da cópia local e não está no GitHub. Reconferir CNPJ e fonte antes de tratá-la como verificada.
- Duas fichas duplicadas da cópia local antiga (`convencao-geral-assembleias-de-deus-brasil` e `igreja-evangelica-assembleia-de-deus-amazonas`) foram descartadas: já existem como `cgadb` e `ieadam`.

## Regras que continuam valendo

- Só Brasil.
- Igrejas locais ficam fora; entram entidades com identidade própria.
- Sem números de impacto, ranking ou curadoria editorial.
- Livros e podcasts ficam fora do catálogo.
- Confissões de fé ficam como coleção separada.
- Nenhum commit, push ou deploy sem pedido explícito.

## Consequências no código

- `catalogo/organizacoes/assembleia-de-deus.json` foi removido.
- Foram criadas candidatas para CGADB e IEADAM.
- `catalogo/organizacoes/visao-mundial.json` foi renomeada para “Visão Mundial
  Brasil” e teve a pendência ajustada.
- Em 12/11/2026 o catálogo passou de 7 para 9 organizações: 1 publicada (Igreja Presbiteriana do Brasil) e 8 candidatas. O estado atual está acima.
- A página `/criterios` foi criada para publicar o escopo e o processo de
  verificação.

## Pendências abertas

- Verificar as candidatas restantes em lotes pequenos, começando pelas 25
  marcadas como “manter para verificação” que ainda não foram publicadas.
- Resolver identidade, CNPJ e relação das 19 marcadas como “pesquisar mais”.
- Definir o domínio final e configurar o projeto na Vercel.
- Confirmar se o recorte restrito permanece depois da primeira leva; se mudar,
  revisar os itens 20 e 28 do lote 50 (neopentecostais).
