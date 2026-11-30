import { describe, expect, it } from "vitest";
import { BRASIL, UFS_MAPA } from "./mapa-ufs";
import { TOTAL_EVANGELICAL_POPULATION, TOTAL_EVANGELICAL_SHARE } from "./statistics";

describe("dados do mapa (Censo 2022)", () => {
  it("tem as 27 unidades da federação, sem repetição", () => {
    expect(UFS_MAPA).toHaveLength(27);
    expect(new Set(UFS_MAPA.map((uf) => uf.sigla)).size).toBe(27);
  });

  it("a soma dos estados bate com o total do Brasil", () => {
    // O IBGE arredonda cada recorte da amostra expandida; a soma das UFs pode
    // diferir do total nacional em poucas pessoas (em 2022, 1 pessoa).
    const soma = (campo: "total" | "evangelicas") => UFS_MAPA.reduce((acc, uf) => acc + uf[campo], 0);
    expect(Math.abs(soma("total") - BRASIL.total)).toBeLessThanOrEqual(10);
    expect(Math.abs(soma("evangelicas") - BRASIL.evangelicas)).toBeLessThanOrEqual(10);
  });

  it("cada estado tem percentual plausível e caminho SVG", () => {
    for (const uf of UFS_MAPA) {
      const pct = (100 * uf.evangelicas) / uf.total;
      expect(pct, uf.nome).toBeGreaterThan(5);
      expect(pct, uf.nome).toBeLessThan(70);
      expect(uf.d.startsWith("M"), uf.nome).toBe(true);
    }
  });

  it("os números da página derivam do mesmo total", () => {
    expect(TOTAL_EVANGELICAL_POPULATION).toBe(47.3);
    expect(TOTAL_EVANGELICAL_SHARE).toBe(26.8);
  });
});
