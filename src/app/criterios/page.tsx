import { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/content/PageHero";
import { catalogStats } from "@/data/organizations";
import { BRASIL, CENSO_FONTE } from "@/data/mapa-ufs";

export const metadata: Metadata = {
  title: "Critérios e metodologia",
  description:
    "O que entra no Mapa Evangélico, como cada ficha é verificada e como pedir uma correção ou retirada.",
};

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 id={id} className="mb-5 text-3xl text-foreground sm:text-4xl">{title}</h2>
      <div className="reading-text space-y-4 text-foreground/90">{children}</div>
    </section>
  );
}

const Divider = () => <div className="ornament-divider my-14 text-sm" aria-hidden="true">✦</div>;

export default function CriteriosPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparência"
        title="Critérios e metodologia"
        subtitle="Um diretório neutro: o que entra, como verificamos e como corrigir."
      />

      <div className="container mx-auto max-w-3xl px-4 py-14 sm:py-20">
        <p className="mb-14 rounded-lg border border-border bg-secondary/50 px-6 py-5 text-sm text-muted-foreground">
          Hoje o catálogo tem <strong className="text-foreground">{catalogStats.publicadas}</strong>{" "}
          {catalogStats.publicadas === 1 ? "ficha publicada" : "fichas publicadas"} e{" "}
          <strong className="text-foreground">{catalogStats.candidatas}</strong>{" "}
          {catalogStats.candidatas === 1 ? "candidata" : "candidatas"} em verificação. Candidatas não aparecem no site
          até cumprirem todos os critérios abaixo.
        </p>

        <Section id="proposito" eyebrow="Propósito" title="Para que serve o Mapa">
          <p className="capitular">
            Para que evangélicos e não evangélicos se conheçam melhor. O Mapa reúne, lado a lado, as instituições que
            formam o mundo evangélico brasileiro, e cada uma é apresentada nos próprios termos, com fontes.
          </p>
          <p>
            É um <strong>diretório neutro</strong>: não há ranking, nota nem avaliação editorial, e nenhuma ficha
            traz números de impacto (pessoas atendidas, valores arrecadados), porque não temos como conferi-los de forma
            igual para todos.
          </p>
        </Section>

        <Divider />

        <Section id="escopo" eyebrow="Escopo" title="O que entra">
          <ul className="list-none space-y-3 pl-0">
            <li><strong>Só Brasil.</strong> Organizações internacionais entram apenas pela entidade brasileira, com CNPJ e fontes brasileiros.</li>
            <li><strong>Tipos:</strong> denominações, organizações paraeclesiásticas, organizações sociais, instituições de ensino (seminários e faculdades) e publicações.</li>
            <li><strong>Denominações:</strong> protestantes históricas e pentecostais clássicas. Quando uma tradição se organiza em convenções independentes, como as Assembleias de Deus, cada convenção é uma ficha.</li>
            <li><strong>Igrejas locais não entram</strong> como ficha própria. Entram entidades com identidade própria: CNPJ separado ou programa institucional de uma denominação.</li>
            <li><strong>Uma ficha por CNPJ.</strong> Quando mantenedora e mantida têm CNPJs distintos e relevância própria, entram as duas, com a relação indicada.</li>
          </ul>
        </Section>

        <Divider />

        <Section id="verificacao" eyebrow="Verificação" title="Como uma ficha é publicada">
          <p>Uma organização só é publicada quando cumpre os dois critérios:</p>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              <strong>CNPJ ativo</strong> na Receita Federal, com dígitos verificadores válidos.
            </li>
            <li>
              <strong>Vínculo evangélico declarado pela própria entidade</strong>: site, estatuto ou documento oficial
              que afirme a fé evangélica ou o vínculo com uma igreja ou denominação evangélica. Dizer-se apenas
              &ldquo;cristã&rdquo; não basta.
            </li>
          </ol>
          <p>
            Quem não cumpre um dos dois fica como <strong>candidata</strong>, com a pendência registrada, e não aparece
            no site. Cada ficha publicada mostra as fontes consultadas, a data de acesso de cada uma e a data da
            verificação.
          </p>
          <p>
            O catálogo vive em arquivos validados automaticamente: um site que não seja https, um CNPJ com dígito
            inválido, uma data no futuro ou uma ficha duplicada fazem a validação falhar antes da publicação.
          </p>
        </Section>

        <Divider />

        <Section id="correcoes" eyebrow="Correções" title="Correção e retirada">
          <p>
            Toda ficha tem um link para enviar uma correção. A própria entidade, ou qualquer pessoa com uma fonte, pode
            pedir ajuste de dados. Pedidos de retirada feitos pela entidade são atendidos.
          </p>
          <p>
            Escreva para{" "}
            <a href="mailto:contato@mapaevangelico.com.br?subject=Corre%C3%A7%C3%A3o%20no%20Mapa" className="link-classic">
              contato@mapaevangelico.com.br
            </a>{" "}
            ou use o{" "}
            <Link href="/recomendacoes" className="link-classic">
              formulário de recomendação
            </Link>
            .
          </p>
        </Section>

        <Divider />

        <Section id="dados" eyebrow="Dados" title="Estatísticas">
          <p>
            O total nacional e o mapa por estado da página inicial vêm da mesma fonte: o Censo Demográfico 2022 do IBGE,{" "}
            <a href={CENSO_FONTE.url} target="_blank" rel="noopener noreferrer" className="link-classic">
              tabela 10183 do SIDRA
            </a>
            , que conta as {CENSO_FONTE.universo} que se declararam evangélicas:{" "}
            {BRASIL.evangelicas.toLocaleString("pt-BR")} pessoas, ou{" "}
            {((100 * BRASIL.evangelicas) / BRASIL.total).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%.
          </p>
          <p>
            A divulgação preliminar do IBGE, de junho de 2025, arredondava esses números para 47,4 milhões e 26,9%. Os
            dados do mapa são gerados por um script público a partir das APIs do IBGE, e qualquer pessoa pode
            reproduzi-los.
          </p>
        </Section>
      </div>
    </>
  );
}
