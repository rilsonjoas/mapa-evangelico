import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mapa Evangélico",
    short_name: "Mapa Evangélico",
    description: "Portal das organizações evangélicas do Brasil",
    start_url: "/",
    lang: "pt-BR",
    display: "standalone",
    theme_color: "#4b2e39",
    background_color: "#faf7f1",
    icons: [
      { src: "/images/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
