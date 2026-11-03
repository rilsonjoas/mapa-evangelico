import { carregarCatalogo, publicadas } from "../src/lib/catalogo/carregar";
import { MACRORREGIOES, UF_PARA_MACRORREGIAO } from "../src/lib/catalogo/schema";

const c = carregarCatalogo();
const pub = publicadas(c);
const cand = c.organizacoes.length - pub.length;

console.log(`Organizações: ${c.organizacoes.length} (${pub.length} publicadas, ${cand} candidatas)`);
console.log(`Confissões: ${c.confissoes.length}`);

const porRegiao: Record<string, number> = Object.fromEntries(MACRORREGIOES.map((r) => [r, 0]));
for (const o of pub) {
  const regioes = new Set(o.ufs.map((uf) => UF_PARA_MACRORREGIAO[uf]));
  for (const r of regioes) porRegiao[r] += 1;
}
console.log("Publicadas por macrorregião (uma entidade conta em cada região onde atua):", porRegiao);

if (c.erros.length > 0) {
  console.error(`\n${c.erros.length} erro(s) no catálogo:`);
  for (const e of c.erros) console.error(` - ${e}`);
  process.exit(1);
}
console.log("Catálogo válido.");
