import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Biggest Little",
    description: "Event decor, tables & chairs, DJ and VIP hospitality in Reno, NV.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0908",
    theme_color: "#0a0908",
    icons: [
      { src: "/assets/img/favicon.png", sizes: "180x180", type: "image/png" },
      { src: "/assets/img/apple-touch-icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
