import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Diretivas aplicadas de fato: não afetam scripts, então não quebram nada.
const enforcedCsp = [
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join("; ");

// Política completa em modo report-only: o navegador só registra violações no
// console. Depois de validar que nada aparece, troque para enforcement.
// Google Charts (mapa do Brasil) carrega de gstatic.com; AdSense de googlesyndication.
const reportOnlyCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.gstatic.com https://www.google.com https://pagead2.googlesyndication.com`,
  "style-src 'self' 'unsafe-inline' https://www.gstatic.com https://fonts.googleapis.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  `connect-src 'self' https://www.gstatic.com https://www.google.com https://pagead2.googlesyndication.com${isDev ? " ws:" : ""}`,
  "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com",
  enforcedCsp,
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: enforcedCsp },
  { key: "Content-Security-Policy-Report-Only", value: reportOnlyCsp },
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
