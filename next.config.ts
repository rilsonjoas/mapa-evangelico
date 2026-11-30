import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// CSP aplicada (enforcement). Validada em 30/11/2026: nenhuma violação em
// nenhuma página, com um detector que captura violações forçadas.
// 'unsafe-inline' em script-src é exigido pelos scripts inline do Next e do
// next-themes (sem nonce). Fontes e o mapa são servidos pelo próprio site.
//
// ATENÇÃO, ao ativar o AdSense (NEXT_PUBLIC_ADSENSE_CLIENT_ID): ele carrega
// scripts, iframes e conexões de vários domínios do Google além dos listados
// aqui. Antes de ativar em produção, troque o cabeçalho para
// Content-Security-Policy-Report-Only, veja no console o que é bloqueado e
// libere só o necessário.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://pagead2.googlesyndication.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' https://pagead2.googlesyndication.com${isDev ? " ws:" : ""}`,
  "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  ...(isDev
    ? []
    : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]),
];

const nextConfig: NextConfig = {
  // NEXT_DIST_DIR permite um build de verificação em outra pasta (ex.: .next-verify)
  // sem apagar os arquivos de um `pnpm dev` rodando ao mesmo tempo em .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
