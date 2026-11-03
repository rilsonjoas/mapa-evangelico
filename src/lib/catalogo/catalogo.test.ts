import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { cnpjValido } from "./cnpj";
import { carregarCatalogo, publicadas, RAIZ_CATALOGO } from "./carregar";
import { OrganizacaoSchema } from "./schema";

const CNPJ_OK = "11.222.333/0001-81";
const HOJE = new Date("2026-11-03T12:00:00Z");

const fonte = {
  titulo: "Estatuto da entidade",
  url: "https://exemplo.org.br/estatuto",
  acessadoEm: "2026-11-01",
};

function publicada(sobrescrever: Record<string, unknown> = {}) {
  return {
    id: "entidade-exemplo",
    nome: "Entidade Exemplo",
    tipo: "social",
    status: "publicada",
    descricao: "Entidade fictícia usada apenas nos testes do esquema do catálogo.",
    areas: ["assistencia-social"],
    tradicao: "batista",
    ufs: ["PE"],
    cnpj: CNPJ_OK,
    siteOficial: "https://exemplo.org.br",
    vinculo: { descricao: "Mantida pela Convenção Batista (fictícia).", fonte },
    fontes: [fonte],
    verificadoEm: "2026-11-02",
    ...sobrescrever,
  };
}

function candidata(sobrescrever: Record<string, unknown> = {}) {
  return {
    id: "candidata-exemplo",
    nome: "Candidata Exemplo",
    tipo: "paraeclesiastica",
    status: "candidata",
    pendencia: "Falta confirmar CNPJ e vínculo declarado.",
    ...sobrescrever,
  };
}

describe("cnpjValido", () => {
  it("aceita CNPJ com dígitos verificadores corretos, com ou sem máscara", () => {
    expect(cnpjValido(CNPJ_OK)).toBe(true);
    expect(cnpjValido("11222333000181")).toBe(true);
  });
  it("rejeita dígito errado, tamanho errado e sequência repetida", () => {
    expect(cnpjValido("11.222.333/0001-82")).toBe(false);
    expect(cnpjValido("1122233300018")).toBe(false);
    expect(cnpjValido("00000000000000")).toBe(false);
  });
});

describe("OrganizacaoSchema", () => {
  it("aceita candidata mínima, com pendência escrita", () => {
    expect(OrganizacaoSchema.safeParse(candidata()).success).toBe(true);
  });
  it("exige pendência na candidata", () => {
    const { pendencia: _p, ...semPendencia } = candidata();
    void _p;
    expect(OrganizacaoSchema.safeParse(semPendencia).success).toBe(false);
  });
  it("aceita publicada completa e guarda o CNPJ só com dígitos", () => {
    const r = OrganizacaoSchema.safeParse(publicada());
    expect(r.success).toBe(true);
    if (r.success && r.data.status === "publicada") expect(r.data.cnpj).toBe("11222333000181");
  });
  it.each([
    ["CNPJ inválido", { cnpj: "11.222.333/0001-82" }],
    ["sem verificadoEm", { verificadoEm: undefined }],
    ["sem fontes", { fontes: [] }],
    ["sem vínculo", { vinculo: undefined }],
    ["site sem https", { siteOficial: "http://exemplo.org.br" }],
    ["sem UF", { ufs: [] }],
    ["data fora do formato", { verificadoEm: "02/11/2026" }],
  ])("rejeita publicada: %s", (_nome, mudanca) => {
    expect(OrganizacaoSchema.safeParse(publicada(mudanca)).success).toBe(false);
  });
  it("rejeita campo de impacto desconhecido sem aceitá-lo no resultado", () => {
    const r = OrganizacaoSchema.safeParse(publicada({ pessoasAtendidas: 1000 }));
    if (r.success) expect(r.data).not.toHaveProperty("pessoasAtendidas");
  });
});

describe("carregarCatalogo", () => {
  const dirs: string[] = [];
  afterEach(() => {
    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
  });

  function montar(arquivos: Record<string, unknown>, confissoes: Record<string, unknown> = {}) {
    const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "catalogo-"));
    dirs.push(raiz);
    fs.mkdirSync(path.join(raiz, "organizacoes"));
    fs.mkdirSync(path.join(raiz, "confissoes"));
    for (const [nome, conteudo] of Object.entries(arquivos)) {
      fs.writeFileSync(path.join(raiz, "organizacoes", nome), JSON.stringify(conteudo));
    }
    for (const [nome, conteudo] of Object.entries(confissoes)) {
      fs.writeFileSync(path.join(raiz, "confissoes", nome), JSON.stringify(conteudo));
    }
    return raiz;
  }

  it("só expõe publicadas ao site", () => {
    const raiz = montar({
      "entidade-exemplo.json": publicada(),
      "candidata-exemplo.json": candidata(),
    });
    const c = carregarCatalogo(raiz, HOJE);
    expect(c.erros).toEqual([]);
    expect(c.organizacoes).toHaveLength(2);
    expect(publicadas(c).map((o) => o.id)).toEqual(["entidade-exemplo"]);
  });

  it("acusa arquivo com nome diferente do id", () => {
    const c = carregarCatalogo(montar({ "outro-nome.json": candidata() }), HOJE);
    expect(c.erros.join("\n")).toMatch(/nome do arquivo/);
  });

  it("acusa CNPJ repetido e nome duplicado", () => {
    const c = carregarCatalogo(
      montar({
        "a.json": publicada({ id: "a" }),
        "b.json": publicada({ id: "b", nome: "Entidade  EXEMPLO" }),
      }),
      HOJE,
    );
    const texto = c.erros.join("\n");
    expect(texto).toMatch(/CNPJ 11222333000181 repetido/);
    expect(texto).toMatch(/nome duplicado/);
  });

  it("acusa verificação datada no futuro", () => {
    const c = carregarCatalogo(
      montar({ "entidade-exemplo.json": publicada({ verificadoEm: "2027-01-01" }) }),
      HOJE,
    );
    expect(c.erros.join("\n")).toMatch(/no futuro/);
  });

  it("acusa JSON ilegível sem lançar exceção", () => {
    const raiz = montar({});
    fs.writeFileSync(path.join(raiz, "organizacoes", "quebrado.json"), "{ não é json");
    const c = carregarCatalogo(raiz, HOJE);
    expect(c.erros.join("\n")).toMatch(/JSON ilegível/);
  });

  it("confissão só pode ser adotada por denominação existente", () => {
    const confissao = {
      id: "confissao-exemplo",
      titulo: "Confissão Exemplo",
      ano: 1689,
      descricao: "Documento fictício usado apenas nos testes do esquema do catálogo.",
      adotadaPor: ["entidade-exemplo", "nao-existe"],
      fonte,
      verificadoEm: "2026-11-02",
    };
    const c = carregarCatalogo(
      montar({ "entidade-exemplo.json": publicada() }, { "confissao-exemplo.json": confissao }),
      HOJE,
    );
    const texto = c.erros.join("\n");
    expect(texto).toMatch(/"nao-existe" não existe/);
    expect(texto).toMatch(/"entidade-exemplo" não é uma denominação/);
  });
});

describe("catálogo real do repositório", () => {
  it("passa em todas as validações", () => {
    const c = carregarCatalogo(RAIZ_CATALOGO);
    expect(c.erros).toEqual([]);
  });
});
