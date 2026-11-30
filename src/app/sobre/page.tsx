import { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import PageHero from "@/components/content/PageHero";
import CategoryIcon from "@/components/content/CategoryIcon";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a missão e os objetivos do Mapa Evangélico, o diretório das organizações evangélicas do Brasil.",
};

const OFFERINGS = [
  {
    categoryId: "denominacoes",
    title: "Denominações",
    text: "As principais denominações evangélicas do Brasil, suas histórias e características.",
  },
  {
    categoryId: "projetos-sociais",
    title: "Projetos sociais",
    text: "Iniciativas de impacto comunitário e transformação social mantidas por evangélicos.",
  },
  {
    categoryId: "confissoes-fe",
    title: "Confissões de fé",
    text: "Documentos doutrinários que moldaram e ainda moldam a fé evangélica.",
  },
  {
    categoryId: "seminarios-faculdades",
    title: "Educação teológica",
    text: "Seminários, faculdades e revistas acadêmicas evangélicas.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre o projeto"
        title="Sobre o Mapa Evangélico"
        subtitle="Um diretório que conecta e mapeia o diverso mundo evangélico brasileiro."
      />

      <div className="container mx-auto max-w-3xl px-4 py-14 sm:py-20">
        <section aria-labelledby="missao">
          <p className="eyebrow mb-3">Nossa missão</p>
          <h2 id="missao" className="mb-6 text-3xl text-foreground sm:text-4xl">
            Unidade no essencial, diversidade no resto
          </h2>
          <div className="capitular reading-text space-y-5 text-foreground/90">
            <p>
              Queremos ser um lugar onde cristãos e não cristãos possam compreender melhor o
              cristianismo evangélico brasileiro. Apesar das diferenças denominacionais e litúrgicas,
              existe um núcleo de crenças e valores que une a vasta comunidade evangélica do país.
            </p>
            <p>
              O Mapa reúne essas expressões lado a lado, como livros de uma mesma estante, para que
              cada uma possa ser conhecida em seus próprios termos.
            </p>
          </div>
        </section>

        <div className="ornament-divider my-14 text-sm" aria-hidden="true">✦</div>

        <section aria-labelledby="oferecemos">
          <p className="eyebrow mb-3">Na estante</p>
          <h2 id="oferecemos" className="mb-8 text-3xl text-foreground sm:text-4xl">
            O que você encontra aqui
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {OFFERINGS.map((item) => (
              <li key={item.categoryId} className="rounded-lg border border-border bg-card p-6">
                <CategoryIcon categoryId={item.categoryId} className="mb-4 h-6 w-6 text-ornament" />
                <h3 className="text-2xl text-foreground">{item.title}</h3>
                <p className="mt-2 font-serif text-[1.02rem] leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="ornament-divider my-14 text-sm" aria-hidden="true">✦</div>

        <section aria-labelledby="publico">
          <p className="eyebrow mb-3">Para quem</p>
          <h2 id="publico" className="mb-6 text-3xl text-foreground sm:text-4xl">Público</h2>
          <p className="reading-text text-foreground/90">
            O Mapa é para cristãos e não cristãos que buscam informações confiáveis sobre o
            cristianismo evangélico no Brasil. O foco está nas denominações protestantes históricas e
            pentecostais clássicas, numa visão ampla e respeitosa da diversidade evangélica brasileira.
          </p>
        </section>

        <section
          aria-labelledby="contato"
          className="mt-16 rounded-xl border border-border bg-pergaminho px-6 py-10 text-center sm:px-10"
        >
          <span className="text-ornament" aria-hidden="true">✦ ✧ ✦</span>
          <h2 id="contato" className="mt-3 text-3xl text-foreground">Fale conosco</h2>
          <p className="mx-auto mt-3 max-w-md font-serif text-lg text-muted-foreground">
            Sugestões, colaborações ou dúvidas? Escreva para nós ou envie uma recomendação.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:contato@mapaevangelico.com.br"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              contato@mapaevangelico.com.br
            </a>
            <Link
              href="/recomendacoes"
              className="inline-flex items-center rounded-md border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Enviar recomendação
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
