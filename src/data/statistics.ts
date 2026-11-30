export interface StateData {
  state: string;
  percentage: number;
}

export const evangelicalStatistics: StateData[] = [
  { state: "Acre", percentage: 43.7 },
  { state: "Alagoas", percentage: 28.9 },
  { state: "Amapá", percentage: 48 },
  { state: "Amazonas", percentage: 40.2 },
  { state: "Bahia", percentage: 26.4 },
  { state: "Ceará", percentage: 28.6 },
  { state: "Distrito Federal", percentage: 45.8 },
  { state: "Espírito Santo", percentage: 56.1 },
  { state: "Goiás", percentage: 30.1 },
  { state: "Maranhão", percentage: 28.2 },
  { state: "Mato Grosso", percentage: 44.2 },
  { state: "Mato Grosso do Sul", percentage: 46.5 },
  { state: "Minas Gerais", percentage: 30.2 },
  { state: "Pará", percentage: 39.8 },
  { state: "Paraíba", percentage: 26.1 },
  { state: "Paraná", percentage: 23.2 },
  { state: "Pernambuco", percentage: 42.3 },
  { state: "Piauí", percentage: 18 },
  { state: "Rio de Janeiro", percentage: 52.4 },
  { state: "Rio Grande do Norte", percentage: 20.4 },
  { state: "Rio Grande do Sul", percentage: 32.3 },
  { state: "Rondônia", percentage: 46.8 },
  { state: "Roraima", percentage: 45.3 },
  { state: "Santa Catarina", percentage: 39 },
  { state: "São Paulo", percentage: 35.1 },
  { state: "Sergipe", percentage: 21.8 },
  { state: "Tocantins", percentage: 35 },
];

// Censo Demográfico 2022 (IBGE), resultados de religião divulgados em junho de 2025:
// 47,4 milhões de evangélicos, 26,9% da população de 10 anos ou mais.
// O valor anterior (64,3 milhões) não tinha fonte e não batia com o Censo.
export const TOTAL_EVANGELICAL_POPULATION = 47.4; // milhões
export const TOTAL_EVANGELICAL_SHARE = 26.9; // %
export const EVANGELICAL_SOURCE = "Censo 2022, IBGE";

// ATENÇÃO: os percentuais por estado acima ainda não têm fonte nem ano
// documentados. Conferir com o Censo 2022 antes de divulgar o site.
export const STATE_DATA_VERIFIED = false;