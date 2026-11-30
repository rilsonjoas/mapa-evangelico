import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import PageHero from "@/components/content/PageHero";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de uso e condições de utilização do portal Mapa Evangélico",
};

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <PageHero
        eyebrow="Documentos"
        title="Termos de Uso"
        subtitle="Condições gerais de uso do Mapa Evangélico."
      />

      {/* Content Section */}
      <div className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="mb-8 border border-border shadow-none">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <AlertCircle className="h-8 w-8 text-ornament mr-3" />
                <h2 className="text-2xl font-bold text-foreground">Última atualização</h2>
              </div>
              <p className="text-muted-foreground">
                Estes termos foram atualizados pela última vez em 23 de janeiro de 2025.
              </p>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="border border-border shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">1. Aceitação dos Termos</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ao acessar e usar o portal Mapa Evangélico, você concorda em estar sujeito a estes Termos de Uso 
                  e todas as leis e regulamentos aplicáveis. Se você não concordar com algum destes termos, 
                  está proibido de usar ou acessar este site.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">2. Uso do Conteúdo</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  O conteúdo disponibilizado no Mapa Evangélico é destinado para fins informativos e educacionais. 
                  Você pode:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Visualizar e navegar pelo conteúdo do site</li>
                  <li>Compartilhar links para páginas específicas</li>
                  <li>Citar informações com devida atribuição</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">3. Limitações</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Sem permissão expressa, você não pode:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Reproduzir, duplicar ou copiar material do site para fins comerciais</li>
                  <li>Usar conteúdo de forma que possa danificar nossa reputação</li>
                  <li>Tentar acessar áreas restritas do sistema</li>
                  <li>Interferir no funcionamento normal do site</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">4. Informações das Organizações</h3>
                <p className="text-muted-foreground leading-relaxed">
                  As informações sobre organizações evangélicas são fornecidas para fins informativos. 
                  Encorajamos os usuários a verificar informações diretamente com as organizações. 
                  Não nos responsabilizamos por mudanças nas informações de contato ou atividades das organizações listadas.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">5. Isenção de Responsabilidade</h3>
                <p className="text-muted-foreground leading-relaxed">
                  O material no site do Mapa Evangélico é fornecido &ldquo;como está&rdquo;. Não oferecemos garantias, 
                  expressas ou implícitas, e por este meio renunciamos e negamos todas as outras garantias, 
                  incluindo, sem limitação, garantias implícitas de comercialização, adequação para um propósito específico.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">6. Limitações</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Em nenhum caso o Mapa Evangélico ou seus fornecedores serão responsáveis por quaisquer danos 
                  (incluindo, sem limitação, danos por perda de dados ou lucro, ou devido à interrupção dos negócios) 
                  decorrentes do uso ou da incapacidade de usar os materiais no site do Mapa Evangélico.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">7. Modificações</h3>
                <p className="text-muted-foreground leading-relaxed">
                  O Mapa Evangélico pode revisar estes termos de serviço a qualquer momento, sem aviso prévio. 
                  Ao usar este site, você concorda em estar sujeito à versão atual destes Termos de Uso.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-none">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">8. Contato</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco através do email:{" "}
                  <a 
                    href="mailto:contato@mapaevangelico.com.br" 
                    className="link-classic font-medium"
                  >
                    contato@mapaevangelico.com.br
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}