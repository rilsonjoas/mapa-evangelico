import type { Metadata } from "next";
import { Cormorant_Garamond, EB_Garamond, Inter } from "next/font/google";
import "./globals.css";
import ClientWrapper from "./client-wrapper";
import CookieConsent from "@/components/consent/CookieConsent";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SITE_URL } from "@/lib/site";

// Design Narniano: Cormorant Garamond nos títulos ("a voz da tradição"),
// EB Garamond no texto de leitura, Inter na interface. Self-hosted pelo next/font.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mapa Evangélico — o mosaico da fé evangélica brasileira",
    template: "%s | Mapa Evangélico",
  },
  description:
    "Diretório das organizações evangélicas do Brasil: denominações, projetos sociais, organizações paraeclesiásticas, seminários e publicações.",
  keywords: "evangélicos, brasil, denominações, projetos sociais, missões, cristianismo",
  authors: [{ name: "Mapa Evangélico" }],
  openGraph: {
    title: "Mapa Evangélico",
    description: "O mosaico da fé evangélica brasileira",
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
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${ebGaramond.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png" />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <ClientWrapper>{children}</ClientWrapper>
          {/* Banner LGPD; o script do AdSense só carrega após o visitante aceitar */}
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
