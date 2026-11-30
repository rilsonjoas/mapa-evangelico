import { BRASIL, CENSO_FONTE } from "./mapa-ufs";

// Totais nacionais derivados da mesma tabela do Censo 2022 usada no mapa
// (SIDRA 10183, pessoas de 10 anos ou mais), para os números da página não
// divergirem entre si. A divulgação preliminar do IBGE (junho de 2025) arredondava
// para 47,4 milhões e 26,9%; a tabela atual dá 47.257.958 e 26,8%.
export const TOTAL_EVANGELICAL_POPULATION = Math.round(BRASIL.evangelicas / 100_000) / 10; // milhões, 1 casa
export const TOTAL_EVANGELICAL_SHARE = Math.round((1000 * BRASIL.evangelicas) / BRASIL.total) / 10; // %
export const EVANGELICAL_SOURCE = "Censo 2022, IBGE";
export const EVANGELICAL_SOURCE_URL = CENSO_FONTE.url;
