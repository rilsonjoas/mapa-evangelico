// Gera src/data/mapa-ufs.ts a partir das APIs públicas do IBGE:
//  - malha das UFs (API de malhas v3, qualidade mínima);
//  - pessoas de 10 anos ou mais, total e evangélicas, por UF (Censo 2022, SIDRA tabela 10183).
// Uso: node scripts/gerar-dados-mapa.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SAIDA = path.join(RAIZ, "src/data/mapa-ufs.ts");

const URL_MALHA =
  "https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR?formato=application/vnd.geo+json&qualidade=minima&intrarregiao=UF";
const TABELA = 10183;
const URL_CENSO =
  `https://servicodados.ibge.gov.br/api/v3/agregados/${TABELA}/periodos/2022/variaveis/140` +
  "?localidades=N1[all]|N3[all]&classificacao=133[95278,95277]";
const CAT_TOTAL = "95278";
const CAT_EVANGELICAS = "95277";

const SIGLAS = {
  11: "RO", 12: "AC", 13: "AM", 14: "RR", 15: "PA", 16: "AP", 17: "TO",
  21: "MA", 22: "PI", 23: "CE", 24: "RN", 25: "PB", 26: "PE", 27: "AL", 28: "SE", 29: "BA",
  31: "MG", 32: "ES", 33: "RJ", 35: "SP", 41: "PR", 42: "SC", 43: "RS",
  50: "MS", 51: "MT", 52: "GO", 53: "DF",
};

async function baixarJson(url, accept = "application/json") {
  const resposta = await fetch(url, { headers: { Accept: accept } });
  if (!resposta.ok) throw new Error(`${resposta.status} ao baixar ${url}`);
  return resposta.json();
}

// --- Censo ---------------------------------------------------------------
const censo = await baixarJson(URL_CENSO);
const resultados = censo[0].resultados;
const porCategoria = (cat) =>
  resultados.find((r) => r.classificacoes.some((c) => c.id === "133" && Object.keys(c.categoria)[0] === cat));
const total = porCategoria(CAT_TOTAL);
const evangelicas = porCategoria(CAT_EVANGELICAS);

const dados = new Map();
for (const serie of total.series) {
  const ev = evangelicas.series.find((s) => s.localidade.id === serie.localidade.id);
  dados.set(serie.localidade.id, {
    nome: serie.localidade.nome,
    total: Number(serie.serie["2022"]),
    evangelicas: Number(ev.serie["2022"]),
  });
}

// --- Malha e projeção ----------------------------------------------------
const malha = await baixarJson(URL_MALHA, "application/vnd.geo+json");
const LARGURA = 1000;
const LAT0 = (-15 * Math.PI) / 180; // paralelo central do Brasil
const projetar = ([lon, lat]) => [lon * Math.cos(LAT0), -lat];

let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
const aneis = (geometria) =>
  (geometria.type === "Polygon" ? [geometria.coordinates] : geometria.coordinates).flat();
for (const f of malha.features) {
  for (const anel of aneis(f.geometry)) {
    for (const ponto of anel) {
      const [x, y] = projetar(ponto);
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
  }
}
const escala = LARGURA / (maxX - minX);
const ALTURA = Math.round((maxY - minY) * escala);
const arred = (v) => Math.round(v * 10) / 10;

function caminho(geometria) {
  let d = "";
  for (const anel of aneis(geometria)) {
    let anterior = "";
    const pontos = [];
    for (const ponto of anel) {
      const [x, y] = projetar(ponto);
      const p = `${arred((x - minX) * escala)},${arred((y - minY) * escala)}`;
      if (p !== anterior) pontos.push(p);
      anterior = p;
    }
    if (pontos.length > 2) d += `M${pontos.join("L")}Z`;
  }
  return d;
}

const ufs = malha.features
  .map((f) => {
    const codigo = String(f.properties.codarea);
    const censoUf = dados.get(codigo);
    if (!censoUf) throw new Error(`UF ${codigo} sem dados no Censo`);
    return {
      codigo,
      sigla: SIGLAS[codigo],
      nome: censoUf.nome,
      total: censoUf.total,
      evangelicas: censoUf.evangelicas,
      d: caminho(f.geometry),
    };
  })
  .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

const brasil = dados.get("1");

const conteudo = `// ARQUIVO GERADO por scripts/gerar-dados-mapa.mjs. Não edite à mão.
// Fontes (IBGE, consultadas em ${new Date().toISOString().slice(0, 10)}):
//  - Censo Demográfico 2022, SIDRA tabela ${TABELA}: pessoas de 10 anos ou mais, total e religião "Evangélicas".
//  - Malha das UFs: API de malhas do IBGE v3 (qualidade mínima), projeção equirretangular.

export interface UfMapa {
  codigo: string;
  sigla: string;
  nome: string;
  /** Pessoas de 10 anos ou mais */
  total: number;
  /** Das quais se declararam evangélicas */
  evangelicas: number;
  /** Caminho SVG no viewBox do mapa */
  d: string;
}

export const MAPA_VIEWBOX = "0 0 ${LARGURA} ${ALTURA}";

export const CENSO_FONTE = {
  titulo: "Censo Demográfico 2022, IBGE (SIDRA, tabela ${TABELA})",
  url: "https://sidra.ibge.gov.br/tabela/${TABELA}",
  universo: "pessoas de 10 anos ou mais",
};

export const BRASIL = { total: ${brasil.total}, evangelicas: ${brasil.evangelicas} };

export const UFS_MAPA: UfMapa[] = ${JSON.stringify(ufs, null, 2)};
`;

writeFileSync(SAIDA, conteudo);
console.log(`Gerado ${path.relative(RAIZ, SAIDA)}: ${ufs.length} UFs, ${(conteudo.length / 1024).toFixed(1)} KB`);
console.log(`Brasil: ${brasil.evangelicas} evangélicos de ${brasil.total} (${((100 * brasil.evangelicas) / brasil.total).toFixed(1)}%)`);
