import type { MetadataRoute } from "next";
import { CONTENT_CATEGORIES } from "@/data/content-types";
import { organizations } from "@/data/organizations";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/sobre", "/criterios", "/recomendacoes", "/termos", "/privacidade"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.5,
  }));

  const categoryPages = CONTENT_CATEGORIES.map((category) => ({
    url: `${SITE_URL}/${category.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const organizationPages = organizations.map((org) => ({
    url: `${SITE_URL}/${org.category}/${org.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...categoryPages, ...organizationPages];
}
