import type { Metadata } from "next";
import { site } from "./site";

/* ============================================================
   SEO / AEO helpers — page metadata + schema.org JSON-LD.
   Everything here is rendered server-side into static HTML so
   Google, Bing and AI answer engines can read it without JS.
   ============================================================ */

export const abs = (path = "/") => new URL(path, site.url).toString();

export const areaServed = ["Reno", "Sparks", "Lake Tahoe", "Carson City", "Northern Nevada"];

export const keywords = [
  "Reno event rentals",
  "event decor rentals Reno NV",
  "table and chair rentals Reno",
  "Reno wedding DJ",
  "mobile DJ Reno",
  "Indian wedding DJ Reno",
  "Bollywood DJ Nevada",
  "sangeet DJ",
  "baraat dhol Reno",
  "Lake Tahoe wedding DJ",
  "LED video wall rental Reno",
  "bartending staff Reno",
  "event bartenders Nevada",
  "VIP table service",
  "Reno wedding decor",
  "Sparks NV event planner",
  "Carson City event rentals",
  "DJ Weezy",
];

const OG_IMAGE = { url: "/assets/img/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — luxury event decor, DJ & VIP hospitality in Reno, NV` };

/** Per-page metadata with canonical, Open Graph and Twitter tags kept in sync. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

/* ---------- JSON-LD ---------- */

const ORG_ID = abs("/#organization");
const WEBSITE_ID = abs("/#website");

const sameAs = [site.yelp, site.instagramEvents, site.instagramDj, site.tiktok, site.soundcloudDj].filter(Boolean);

export const serviceCatalog = [
  { name: "Event Decor Rentals & Design", path: "/services#rentals", description: "Backdrops, centerpieces, florals, black & white linens, draping, candles, signage and complete room transformations, delivered, installed and removed." },
  { name: "Table & Chair Rentals", path: "/services#tables-chairs", description: "Round tables and quality chairs with black or white linens, delivered and set to your floor plan, then cleared after the event." },
  { name: "Professional Mobile DJ, Sound & Lighting", path: "/dj", description: "Mobile, traveling open-format DJs with MC, live dhol, pro audio, an LED video wall, uplighting, cold sparks and fog for weddings, sangeets, baraats, corporate events and parties." },
  { name: "Bartending Staffing", path: "/services#bartending", description: "Certified, uniformed bartenders, barbacks and bar styling. The client or venue supplies the alcohol." },
  { name: "Catering Coordination", path: "/services#catering", description: "Coordination with your caterer on service timing, buffet and station styling, service staff and dessert tables." },
  { name: "VIP Black Table Service", path: "/#vip", description: "One to two dedicated cocktail servers assigned to your head tables for zero-wait, white-glove table-side service all night." },
];

export const businessJsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "EntertainmentBusiness"],
      "@id": ORG_ID,
      name: site.name,
      alternateName: ["Biggest Little Events", "Biggest Little Events Co."],
      slogan: "Tables · Chairs · Events",
      description:
        "Reno, Nevada event company offering premium event decor rentals, tables & chairs, professional mobile DJ services (DJ Weezy), bartending staffing, catering coordination and VIP Black Table Service — one team, one synchronized setup.",
      url: abs("/"),
      logo: { "@type": "ImageObject", url: abs("/assets/img/apple-touch-icon.png"), width: 512, height: 512 },
      image: [abs("/assets/img/og-image.jpg"), abs("/assets/img/logo-hero.jpg"), abs("/assets/img/logo-badge.jpg")],
      ...(site.phoneDisplay ? { telephone: site.phoneTel || site.phoneDisplay } : {}),
      ...(site.email ? { email: site.email } : {}),
      address: { "@type": "PostalAddress", addressLocality: "Reno", addressRegion: "NV", addressCountry: "US" },
      areaServed: areaServed.map((name) => ({ "@type": name === "Northern Nevada" ? "AdministrativeArea" : "City", name })),
      knowsAbout: ["Wedding entertainment", "Indian weddings", "Sangeet", "Baraat", "Event decor", "Event rentals", "Bartending", "Hospitality staffing"],
      sameAs,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Event Services",
        itemListElement: serviceCatalog.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.description, url: abs(s.path), areaServed: "Reno, NV and Northern Nevada" },
        })),
      },
      potentialAction: { "@type": "ReserveAction", target: abs("/contact"), name: "Check date & get a quote" },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: abs("/"),
      name: site.name,
      inLanguage: "en-US",
      publisher: { "@id": ORG_ID },
    },
  ],
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const faqJsonLd = (faqs: readonly (readonly [string, string])[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const webPageJsonLd = ({ type = "WebPage", name, description, path }: { type?: string; name: string; description: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": abs(path) + "#webpage",
  url: abs(path),
  name,
  description,
  inLanguage: "en-US",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
  primaryImageOfPage: abs("/assets/img/og-image.jpg"),
});

export const orgRef = { "@id": ORG_ID };

/** Renders one or more JSON-LD objects. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
