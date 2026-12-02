# Deploy na Vercel

Decisão de 12/11/2026: a primeira versão será publicada na Vercel. O domínio
final ainda não foi definido.

## Pré-requisitos

- Repositório no GitHub: `rilsonjoas/mapa-evangelico`.
- Conta na Vercel conectada ao GitHub.
- Domínio registrado e acesso ao DNS.

## Configuração do projeto

1. Importe o repositório na Vercel.
2. Framework: Next.js (detectado automaticamente).
3. Install Command: `pnpm install`.
4. Build Command: `pnpm build`.
5. Output: padrão do Next.js, sem exportação estática.
6. Node.js: usar a versão indicada pelo projeto ou a LTS atual.

## Variáveis de ambiente

| Nome | Valor | Obrigatória |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública final, com `https://` | Sim |

Sem essa variável, o projeto usa o fallback definido em `src/lib/site.ts`.
Canonical, sitemap e Open Graph devem apontar para o domínio final.

## Domínio

1. Adicione o domínio no painel da Vercel.
2. Configure os registros DNS indicados pela Vercel.
3. Aguarde a emissão do certificado HTTPS.
4. Confirme que `NEXT_PUBLIC_SITE_URL` usa o mesmo domínio.

## Antes do primeiro deploy

- Rodar `pnpm catalogo:validar`.
- Rodar `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`.
- Confirmar que não há entidade candidata aparecendo no site.
- Confirmar que a política de privacidade continua sem analytics e sem anúncios.

## Operação

- **Preview:** cada pull request gera uma URL de preview.
- **Produção:** deploy automático a partir da branch definida na Vercel.
- **Rollback:** usar o histórico de deployments da Vercel para voltar a uma versão anterior.
- **Headers:** já configurados em `next.config.ts`.
- **Backup:** o catálogo vive no Git; não há banco de dados nesta fase.

## Pendências

- Definir o domínio final.
- Criar o projeto na Vercel.
- Configurar `NEXT_PUBLIC_SITE_URL`.
- Testar um deploy de preview antes de produção.
