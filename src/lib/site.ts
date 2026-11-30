// URL pública do site, usada em sitemap, robots e metadados (Open Graph).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mapaevangelico.com.br"
).replace(/\/$/, "");
