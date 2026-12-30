import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kamrám – a Szemenként alkalmazása",
    short_name: "Kamrám",
    description: "Kamraleltár fogyásbecsléssel, üvegnyilvántartás, következő kosár – a Szemenként csomagolásmentes bolttól.",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#f6f1e7",
    theme_color: "#2b382a",
    lang: "hu",
    icons: [
      { src: "/icons/app-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/app-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/app-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
