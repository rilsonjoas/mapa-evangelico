import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientWrapper from "./client-wrapper";
import CookieConsent from "@/components/consent/CookieConsent";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mapa Evangélico",
  description: "Portal que serve de hub para as organizações evangélicas do país. Com denominações, projetos sociais, missões, documentos em comum, história e muito mais.",
  keywords: "evangélicos, brasil, denominações, projetos sociais, missões, cristianismo",
  authors: [{ name: "Mapa Evangélico" }],
  openGraph: {
    title: "Mapa Evangélico",
    description: "Portal das organizações evangélicas do Brasil",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png" />
      </head>
      <body className={inter.className}>
        <ClientWrapper>
          {children}
        </ClientWrapper>
        {/* Banner LGPD; o script do AdSense só carrega após o visitante aceitar */}
        <CookieConsent />
      </body>
    </html>
  );
}
