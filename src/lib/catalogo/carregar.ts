import fs from "node:fs";
import path from "node:path";
import {
  ConfissaoSchema,
  OrganizacaoSchema,
  type Confissao,
  type Organizacao,
  type OrganizacaoPublicada,
} from "./schema";

export const RAIZ_CATALOGO = path.join(process.cwd(), "catalogo");

export interface ResultadoCatalogo {
  organizacoes: Organizacao[];
  confissoes: Confissao[];
  erros: string[];
}

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function lerJson(arquivo: string): { dados?: unknown; erro?: string } {
  try {
    return { dados: JSON.parse(fs.readFileSync(arquivo, "utf-8")) };
  } catch (e) {
    return { erro: `${path.basename(arquivo)}: JSON ilegível (${(e as Error).message})` };
  }
}

function listarJson(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => path.join(dir, f));
}

/**
 * Lê e valida o catálogo inteiro. Nunca lança: devolve `erros` para quem decide
 * (o script de CI falha se houver algum; o site só usa o que passou).
 */
export function carregarCatalogo(raiz: string = RAIZ_CATALOGO, hoje: Date = new Date()): ResultadoCatalogo {
  const erros: string[] = [];
  const organizacoes: Organizacao[] = [];
  const confissoes: Confissao[] = [];
  const hojeIso = hoje.toISOString().slice(0, 10);

  for (const arquivo of listarJson(path.join(raiz, "organizacoes"))) {
    const nome = path.basename(arquivo);
    const { dados, erro } = lerJson(arquivo);
    if (erro) {
      erros.push(erro);
      continue;
    }
    const r = OrganizacaoSchema.safeParse(dados);
    if (!r.success) {
      for (const issue of r.error.issues) {
        erros.push(`${nome}: ${issue.path.join(".") || "(raiz)"}: ${issue.message}`);
      }
      continue;
    }
    if (nome !== `${r.data.id}.json`) {
      erros.push(`${nome}: o nome do arquivo deve ser "${r.data.id}.json" (igual ao id)`);
    }
    if (r.data.status === "publicada") {
      if (r.data.verificadoEm > hojeIso) erros.push(`${nome}: verificadoEm está no futuro`);
      for (const f of [...r.data.fontes, r.data.vinculo.fonte]) {
        if (f.acessadoEm > hojeIso) erros.push(`${nome}: acessadoEm no futuro em "${f.titulo}"`);
      }
    }
    organizacoes.push(r.data);
  }

  const ids = new Map<string, number>();
  const cnpjs = new Map<string, string>();
  const nomes = new Map<string, string>();
  for (const o of organizacoes) {
    ids.set(o.id, (ids.get(o.id) ?? 0) + 1);
    if (o.cnpj) {
      const outro = cnpjs.get(o.cnpj);
      if (outro) erros.push(`CNPJ ${o.cnpj} repetido em "${outro}" e "${o.id}"`);
      else cnpjs.set(o.cnpj, o.id);
    }
    const n = normalizar(o.nome);
    const outroNome = nomes.get(n);
    if (outroNome) erros.push(`nome duplicado: "${outroNome}" e "${o.id}"`);
    else nomes.set(n, o.id);
  }
  for (const [id, qtd] of ids) if (qtd > 1) erros.push(`id repetido: ${id}`);

  for (const arquivo of listarJson(path.join(raiz, "confissoes"))) {
    const nome = path.basename(arquivo);
    const { dados, erro } = lerJson(arquivo);
    if (erro) {
      erros.push(erro);
      continue;
    }
    const r = ConfissaoSchema.safeParse(dados);
    if (!r.success) {
      for (const issue of r.error.issues) {
        erros.push(`${nome}: ${issue.path.join(".") || "(raiz)"}: ${issue.message}`);
      }
      continue;
    }
    if (nome !== `${r.data.id}.json`) erros.push(`${nome}: o nome do arquivo deve ser "${r.data.id}.json"`);
    for (const ref of r.data.adotadaPor) {
      const alvo = organizacoes.find((o) => o.id === ref);
      if (!alvo) erros.push(`${nome}: adotadaPor "${ref}" não existe em organizacoes/`);
      else if (alvo.tipo !== "denominacao") erros.push(`${nome}: adotadaPor "${ref}" não é uma denominação`);
    }
    confissoes.push(r.data);
  }

  return { organizacoes, confissoes, erros };
}

/** Só o que pode aparecer no site. */
export function publicadas(c: ResultadoCatalogo): OrganizacaoPublicada[] {
  return c.organizacoes.filter((o): o is OrganizacaoPublicada => o.status === "publicada");
}
