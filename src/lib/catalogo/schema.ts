import { z } from "zod";
import { apenasDigitos, cnpjValido } from "./cnpj";

/**
 * Esquema do catálogo do Mapa Evangélico.
 *
 * Regras do projeto (decisões de 03/11/2026, ver nota "Mapa Evangélico" no vault):
 * - só Brasil;
 * - uma organização só é PUBLICADA com CNPJ válido, vínculo evangélico declarado
 *   por fonte da própria entidade e `verificadoEm`;
 * - quem não cumpre fica como CANDIDATA e não aparece no site;
 * - sem números de impacto: nenhum campo aceita "pessoas atendidas" ou valores.
 */

export const TIPOS = [
  "denominacao",
  "paraeclesiastica",
  "social",
  "educacao",
  "publicacao",
] as const;

export const AREAS = [
  "assistencia-social",
  "saude",
  "educacao",
  "recuperacao",
  "missoes",
  "midia-e-publicacao",
  "pesquisa-e-academia",
  "articulacao-e-unidade",
  "direito-e-sociedade",
  "outras",
] as const;

export const TRADICOES = [
  "historica",
  "batista",
  "pentecostal",
  "neopentecostal",
  "luterana",
  "reformada",
  "metodista",
  "anglicana",
  "interdenominacional",
  "outra",
] as const;

export const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG",
  "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

export const MACRORREGIOES = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"] as const;

export const UF_PARA_MACRORREGIAO: Record<(typeof UFS)[number], (typeof MACRORREGIOES)[number]> = {
  AC: "Norte", AP: "Norte", AM: "Norte", PA: "Norte", RO: "Norte", RR: "Norte", TO: "Norte",
  AL: "Nordeste", BA: "Nordeste", CE: "Nordeste", MA: "Nordeste", PB: "Nordeste",
  PE: "Nordeste", PI: "Nordeste", RN: "Nordeste", SE: "Nordeste",
  DF: "Centro-Oeste", GO: "Centro-Oeste", MT: "Centro-Oeste", MS: "Centro-Oeste",
  ES: "Sudeste", MG: "Sudeste", RJ: "Sudeste", SP: "Sudeste",
  PR: "Sul", RS: "Sul", SC: "Sul",
};

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

const dataIso = z
  .string()
  .regex(DATA_ISO, "use o formato AAAA-MM-DD")
  .refine((v) => !Number.isNaN(Date.parse(`${v}T00:00:00Z`)), "data inexistente");

const urlHttps = z
  .string()
  .url()
  .refine((v) => v.startsWith("https://"), "use https://");

const cnpj = z
  .string()
  .refine(cnpjValido, "CNPJ inválido (dígitos verificadores)")
  .transform(apenasDigitos);

export const FonteSchema = z.object({
  titulo: z.string().min(3),
  url: urlHttps,
  acessadoEm: dataIso,
});

export const VinculoSchema = z.object({
  /** Como a própria entidade se declara (denominação, estatuto, confissão). */
  descricao: z.string().min(10),
  /** Documento ou página da entidade que traz a declaração. */
  fonte: FonteSchema,
});

const base = {
  id: z.string().regex(SLUG, "slug em minúsculas, números e hífens"),
  nome: z.string().min(3),
  tipo: z.enum(TIPOS),
};

/** Entidade que ainda não passou na verificação. Não é exibida no site. */
export const CandidataSchema = z.object({
  ...base,
  status: z.literal("candidata"),
  /** O que falta para publicar. Obrigatório, para a pendência não ficar implícita. */
  pendencia: z.string().min(10),
  siteOficial: urlHttps.optional(),
  cnpj: cnpj.optional(),
});

/** Entidade verificada. Exibida no site. */
export const PublicadaSchema = z.object({
  ...base,
  status: z.literal("publicada"),
  descricao: z.string().min(40).max(600),
  areas: z.array(z.enum(AREAS)).min(1),
  tradicao: z.enum(TRADICOES),
  ufs: z.array(z.enum(UFS)).min(1),
  cnpj,
  siteOficial: urlHttps,
  anoFundacao: z.number().int().min(1500).max(new Date().getFullYear()).optional(),
  vinculo: VinculoSchema,
  fontes: z.array(FonteSchema).min(1),
  verificadoEm: dataIso,
});

export const OrganizacaoSchema = z.discriminatedUnion("status", [
  CandidataSchema,
  PublicadaSchema,
]);

export const ConfissaoSchema = z.object({
  id: z.string().regex(SLUG),
  titulo: z.string().min(3),
  ano: z.number().int().min(30).max(new Date().getFullYear()),
  descricao: z.string().min(40).max(600),
  /** Denominações (ids em organizacoes/) que adotam o documento. */
  adotadaPor: z.array(z.string().regex(SLUG)).default([]),
  fonte: FonteSchema,
  verificadoEm: dataIso,
});

export type Organizacao = z.infer<typeof OrganizacaoSchema>;
export type OrganizacaoPublicada = z.infer<typeof PublicadaSchema>;
export type OrganizacaoCandidata = z.infer<typeof CandidataSchema>;
export type Confissao = z.infer<typeof ConfissaoSchema>;
export type Tipo = (typeof TIPOS)[number];
