"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Chart } from "react-google-charts";
import { evangelicalStatistics } from "@/data/statistics";

// Escalas do Design Narniano. Países vizinhos (contexto do GeoChart) ficam num
// neutro bem distinto do menor percentual, para não parecerem estados.
const PALETTE = {
  light: {
    neighbors: "#efe9e0",
    scale: ["#dcc79c", "#b49a60", "#7a4e2d", "#4b2e39"],
  },
  dark: {
    neighbors: "#2a2018",
    scale: ["#5c4632", "#8a6a3f", "#b49a60", "#ecdcae"],
  },
};

// Códigos ISO 3166-2 são inequívocos; nomes dependem da geocodificação do Google.
// O nome por extenso vai no rótulo formatado (`f`), que aparece no tooltip.
const ISO_BY_STATE: Record<string, string> = {
  Acre: "BR-AC", Alagoas: "BR-AL", "Amapá": "BR-AP", Amazonas: "BR-AM", Bahia: "BR-BA",
  "Ceará": "BR-CE", "Distrito Federal": "BR-DF", "Espírito Santo": "BR-ES", "Goiás": "BR-GO",
  "Maranhão": "BR-MA", "Mato Grosso": "BR-MT", "Mato Grosso do Sul": "BR-MS",
  "Minas Gerais": "BR-MG", "Pará": "BR-PA", "Paraíba": "BR-PB", "Paraná": "BR-PR",
  Pernambuco: "BR-PE", "Piauí": "BR-PI", "Rio de Janeiro": "BR-RJ",
  "Rio Grande do Norte": "BR-RN", "Rio Grande do Sul": "BR-RS", "Rondônia": "BR-RO",
  Roraima: "BR-RR", "Santa Catarina": "BR-SC", "São Paulo": "BR-SP", Sergipe: "BR-SE",
  Tocantins: "BR-TO",
};

export default function BrazilMap() {
  const data = [
    ["Estado", "Evangélicos (%)"],
    ...evangelicalStatistics.map((item) => [
      { v: ISO_BY_STATE[item.state] ?? item.state, f: item.state },
      item.percentage,
    ]),
  ];

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const palette = mounted && resolvedTheme === "dark" ? PALETTE.dark : PALETTE.light;

  const options = {
    region: "BR",
    resolution: "provinces",
    backgroundColor: "transparent",
    datalessRegionColor: palette.neighbors,
    defaultColor: palette.neighbors,
    colorAxis: { colors: palette.scale },
    legend: "none",
    keepAspectRatio: true,
    tooltip: { textStyle: { fontName: "Inter", fontSize: 13 } },
  };

  return (
    <div className="h-full w-full">
      <Chart
        chartType="GeoChart"
        width="100%"
        height="100%"
        data={data}
        options={options}
        loader={<div className="h-full w-full animate-pulse rounded-xl bg-muted/60" />}
      />
    </div>
  );
}
