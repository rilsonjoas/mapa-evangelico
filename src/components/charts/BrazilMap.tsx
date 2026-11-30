import { CENSO_FONTE, MAPA_VIEWBOX, UFS_MAPA } from "@/data/mapa-ufs";

// Faixas do percentual de evangélicos (pessoas de 10 anos ou mais). O Censo 2022
// vai de 15,6% (PI) a 44,8% (AC). Cores em --map-1..5 (globals.css), por tema.
const FAIXAS = [
  { ate: 20, rotulo: "até 20%" },
  { ate: 25, rotulo: "20 a 25%" },
  { ate: 30, rotulo: "25 a 30%" },
  { ate: 35, rotulo: "30 a 35%" },
  { ate: Infinity, rotulo: "35% ou mais" },
];

const percentual = (evangelicas: number, total: number) => (100 * evangelicas) / total;
const formatarPct = (valor: number) =>
  valor.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const faixaDe = (pct: number) => FAIXAS.findIndex((f) => pct < f.ate) + 1;

/** Mapa coroplético das UFs em SVG puro, renderizado no servidor (sem JavaScript). */
export default function BrazilMap() {
  const ufs = UFS_MAPA.map((uf) => {
    const pct = percentual(uf.evangelicas, uf.total);
    return { ...uf, pct, faixa: faixaDe(pct) };
  });

  return (
    <div>
      <svg
        viewBox={MAPA_VIEWBOX}
        role="img"
        aria-labelledby="mapa-titulo"
        className="h-auto w-full [&_path]:transition-[filter] [&_path]:duration-200 [&_path:hover]:brightness-110"
      >
        <title id="mapa-titulo">
          Mapa do Brasil com o percentual de evangélicos por estado, segundo o Censo 2022. Os números estão na tabela
          abaixo do mapa.
        </title>
        {ufs.map((uf) => (
          <path
            key={uf.codigo}
            d={uf.d}
            fill={`var(--map-${uf.faixa})`}
            stroke="var(--card)"
            strokeWidth={1.2}
            strokeLinejoin="round"
          >
            <title>{`${uf.nome}: ${formatarPct(uf.pct)}% de evangélicos`}</title>
          </path>
        ))}
      </svg>

      <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground" aria-label="Legenda">
        {FAIXAS.map((faixa, index) => (
          <li key={faixa.rotulo} className="flex items-center gap-1.5">
            <span
              className="inline-block h-3 w-3 rounded-sm ring-1 ring-border"
              style={{ backgroundColor: `var(--map-${index + 1})` }}
              aria-hidden="true"
            />
            {faixa.rotulo}
          </li>
        ))}
      </ul>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-center text-xs text-muted-foreground transition-colors hover:text-foreground">
          Ver os números por estado
        </summary>
        <div className="mt-3 max-h-72 overflow-y-auto rounded-md border border-border">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">
              Percentual de evangélicos entre as {CENSO_FONTE.universo}, por estado
            </caption>
            <thead className="sticky top-0 bg-secondary text-muted-foreground">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">Estado</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">Evangélicos</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">%</th>
              </tr>
            </thead>
            <tbody>
              {[...ufs]
                .sort((a, b) => b.pct - a.pct)
                .map((uf) => (
                  <tr key={uf.codigo} className="border-t border-border">
                    <th scope="row" className="px-3 py-1.5 font-normal">{uf.nome}</th>
                    <td className="px-3 py-1.5 text-right tabular-nums">{uf.evangelicas.toLocaleString("pt-BR")}</td>
                    <td className="px-3 py-1.5 text-right tabular-nums">{formatarPct(uf.pct)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
