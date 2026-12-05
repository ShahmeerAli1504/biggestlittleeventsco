import { site } from "@/lib/site";
import { abs, areaServed, serviceCatalog } from "@/lib/seo";

// /llms.txt — a plain-text brief for AI assistants and answer engines (llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const contact = [
    site.phoneDisplay && `- Phone: ${site.phoneDisplay}`,
    site.email && `- Email: ${site.email}`,
    `- Quote / booking form: ${abs("/contact")}`,
    `- Yelp reviews: ${site.yelp}`,
    `- DJ Weezy Instagram: ${site.instagramDj}`,
    `- DJ Weezy TikTok: ${site.tiktok}`,
    `- WEEZYBEATS SoundCloud: ${site.soundcloudDj}`,
    site.instagramEvents && `- Instagram: ${site.instagramEvents}`,
  ].filter(Boolean);

  const body = `# ${site.name}

> ${site.name} is an event company based in Reno, Nevada offering event decor rentals and design, table & chair rentals, professional mobile DJ services (DJ Weezy) with MC, live dhol and an LED video wall, certified bartending staff, catering coordination and VIP Black Table Service. Services can be booked individually or bundled under one contract with one synchronized setup.

Service area: ${areaServed.join(", ")}. DJs also travel for destination events nationwide.

Pricing: no fixed price sheet — every proposal is custom, based on venue layout, guest count and services. Proposals are delivered within 24–48 hours of an inquiry.

Alcohol: for bartending and VIP service, the client or venue provides all alcohol; ${site.name} provides certified, professional hospitality staff.

Events: weddings, sangeets & baraats, birthdays, corporate galas, anniversaries, quinceañeras, holiday parties, graduations, baby showers and private parties.

## Pages
- [Home](${abs("/")}): overview, VIP Black Table Service, lookbook, how it works, FAQ
- [Services](${abs("/services")}): decor, tables & chairs, DJ, bartending, catering coordination, VIP service
- [Book a DJ](${abs("/dj")}): DJ Weezy, packages (The Party, The Celebration, The Grand Affair), event reels, DJ FAQ
- [Contact & Get a Quote](${abs("/contact")}): inquiry forms for events, DJ bookings and general questions

## Services
${serviceCatalog.map((s) => `- [${s.name}](${abs(s.path)}): ${s.description}`).join("\n")}

## Contact
${contact.join("\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
