"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, Send } from "lucide-react";
import PageHero from "@/components/content/PageHero";
import Link from "next/link";
import { useState } from "react";

export default function RecomendacoesPage() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    categoria: "",
    titulo: "",
    autor: "",
    descricao: "",
    motivo: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Criar o corpo do email
    const emailBody = `
      Nome: ${formData.nome}
      Email: ${formData.email}
      Categoria: ${formData.categoria}
      Título/Nome: ${formData.titulo}
      Site ou cidade/UF: ${formData.autor}
      Descrição: ${formData.descricao}
      Motivo da recomendação: ${formData.motivo}
    `;
    
    // Abrir cliente de email
    window.location.href = `mailto:recomendacoes@mapaevangelico.com.br?subject=${encodeURIComponent(`Recomendação: ${formData.titulo}`)}&body=${encodeURIComponent(emailBody)}`;
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <PageHero
        eyebrow="Colabore"
        title="Envie uma recomendação"
        subtitle="Conhece uma organização, publicação ou recurso que deveria estar nesta estante? Conte para nós."
      />

      {/* Form Section */}
      <div className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="border border-border shadow-none">
            <CardHeader className="text-center pb-8">
              <div className="flex items-center justify-center mb-4">
                <MessageSquare className="h-8 w-8 text-ornament mr-3" />
                <h2 className="text-2xl font-bold text-foreground">Formulário de Recomendação</h2>
              </div>
              <p className="text-muted-foreground">
                Preencha os campos abaixo para nos enviar sua sugestão
              </p>
            </CardHeader>
            
            <CardContent className="px-8 pb-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-foreground mb-2">
                      Seu Nome *
                    </label>
                    <Input
                      id="nome"
                      type="text"
                      required
                      value={formData.nome}
                      onChange={(e) => handleChange("nome", e.target.value)}
                      placeholder="Digite seu nome"
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Seu Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="seu.email@exemplo.com"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="categoria" className="block text-sm font-medium text-foreground mb-2">
                    Categoria *
                  </label>
                  <Select value={formData.categoria} onValueChange={(value) => handleChange("categoria", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="denominacao">Denominação</SelectItem>
                      <SelectItem value="projeto-social">Projeto Social</SelectItem>
                      <SelectItem value="organizacao">Organização</SelectItem>
                      <SelectItem value="seminario">Seminário/Faculdade</SelectItem>
                      <SelectItem value="revista">Revista Acadêmica</SelectItem>
                      <SelectItem value="correcao">Correção de uma ficha existente</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="titulo" className="block text-sm font-medium text-foreground mb-2">
                      Título/Nome *
                    </label>
                    <Input
                      id="titulo"
                      type="text"
                      required
                      value={formData.titulo}
                      onChange={(e) => handleChange("titulo", e.target.value)}
                      placeholder="Nome da organização ou instituição..."
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="autor" className="block text-sm font-medium text-foreground mb-2">
                      Site oficial ou cidade/UF
                    </label>
                    <Input
                      id="autor"
                      type="text"
                      value={formData.autor}
                      onChange={(e) => handleChange("autor", e.target.value)}
                      placeholder="https://... ou Recife/PE"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="descricao" className="block text-sm font-medium text-foreground mb-2">
                    Descrição
                  </label>
                  <Textarea
                    id="descricao"
                    value={formData.descricao}
                    onChange={(e) => handleChange("descricao", e.target.value)}
                    placeholder="Descreva brevemente o que você está recomendando..."
                    className="w-full min-h-[100px]"
                  />
                </div>

                <div>
                  <label htmlFor="motivo" className="block text-sm font-medium text-foreground mb-2">
                    Por que recomenda? *
                  </label>
                  <Textarea
                    id="motivo"
                    required
                    value={formData.motivo}
                    onChange={(e) => handleChange("motivo", e.target.value)}
                    placeholder="Explique por que considera este recurso valioso para a comunidade evangélica..."
                    className="w-full min-h-[120px]"
                  />
                </div>

                <div className="flex justify-center pt-6">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="min-w-[200px]"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Enviar Recomendação
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Information Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <Card className="border border-border shadow-none">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">O que aceitamos?</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Denominações, organizações paraeclesiásticas e projetos sociais</li>
                  <li>• Seminários, faculdades e publicações</li>
                  <li>• Entidades brasileiras, com CNPJ próprio</li>
                  <li>• Correções em fichas já publicadas</li>
                  <li>• Igrejas locais não entram como ficha própria</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-border shadow-none">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Como verificamos?</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• CNPJ ativo na Receita Federal</li>
                  <li>• Vínculo evangélico declarado pela própria entidade (site, estatuto ou documento)</li>
                  <li>• Fontes registradas na ficha, com data de verificação</li>
                  <li>• Sem ranking nem avaliação editorial: o Mapa é um diretório neutro</li>
                </ul>
                <Link href="/criterios" className="link-classic mt-4 inline-block text-sm">
                  Ler os critérios completos
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <Card className="mt-8 border border-border bg-secondary/50 shadow-none">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground">
                <strong>Dúvidas?</strong> Entre em contato conosco através do email:{" "}
                <a 
                  href="mailto:recomendacoes@mapaevangelico.com.br" 
                  className="link-classic font-medium"
                >
                  recomendacoes@mapaevangelico.com.br
                </a>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}