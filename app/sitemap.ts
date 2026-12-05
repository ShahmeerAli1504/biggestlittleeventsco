import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: abs("/"), lastModified, changeFrequency: "monthly", priority: 1, images: [abs("/assets/img/og-image.jpg"), abs("/assets/img/logo-hero.jpg")] },
    { url: abs("/services"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: abs("/dj"), lastModified, changeFrequency: "monthly", priority: 0.9, images: [abs("/assets/img/dj-weezy-studio.jpg")] },
    { url: abs("/contact"), lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];
}
