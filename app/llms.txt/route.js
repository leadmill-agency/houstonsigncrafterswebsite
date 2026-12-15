import { BUSINESS, SERVICE_AREAS, CREDENTIALS, TURNAROUND } from "@/data/business";
import { getAllServices } from "@/data/services";
import { getAllMarkets } from "@/data/markets";
import { PRICING, formatRange } from "@/data/pricing";
import { getAllPosts } from "@/lib/blog";
import { getPortfolio } from "@/data/portfolio";
import { getCase } from "@/data/case-studies";

// llms.txt — a concise, markdown site map for AI systems, generated from the
// same data files as the pages so it can never drift. (Evidence on llms.txt
// adoption is weak as of 2026 — shipped as cheap insurance at the owner's
// request; the robots.txt AI-crawler rules + on-page content do the real work.)

export const dynamic = "force-static";

export function GET() {
  const services = getAllServices();
  const markets = getAllMarkets();
  const posts = getAllPosts();
  const B = BUSINESS.url;

  const jobs = getPortfolio().filter((p) => getCase(p.id));
  const lines = [
    `# ${BUSINESS.name}`,
    "",
    `> Custom sign company in Houston, TX. We design, fabricate, permit, and install commercial signs with our own in-house team: channel letters, monument signs, vehicle wraps, wall graphics, interior signs, and banners. Family-owned. ${BUSINESS.reviews.rating.toFixed(1)} stars from ${BUSINESS.reviews.count} ${BUSINESS.reviews.source} reviews (November 2026). Free written quote within one business day. 5-year warranty; UL-certified illuminated signage.`,
    "",
    `Address: ${BUSINESS.address.streetAddress}, ${BUSINESS.address.addressLocality}, ${BUSINESS.address.addressRegion} ${BUSINESS.address.postalCode}`,
    `Phone: ${BUSINESS.phone} · Email: ${BUSINESS.email} · Hours: ${BUSINESS.hoursLabel}`,
    `Service area: ${SERVICE_AREAS.join(", ")} and the surrounding Houston, San Antonio, and Austin metros (local staff in San Antonio and Austin).`,
    "",
    `Credentials: ${CREDENTIALS.sentence}`,
    `Turnaround: ${TURNAROUND.sentence}`,
    "",
    "## Key pages",
    "",
    `- [Company facts](${B}/company-facts): what we do, where we work, warranty, certifications`,
    `- [Pricing](${B}/pricing): real installed price ranges per sign type`,
    `- [Get a free quote](${B}/quote): itemized written quote within one business day`,
    `- [Portfolio](${B}/portfolio): recent Houston installs`,
    `- [About](${B}/about)`,
    `- [Contact](${B}/contact)`,
    `- [For general contractors](${B}/general-contractors)`,
    `- [For property managers](${B}/property-managers)`,
    `- [Franchise & multi-location signage](${B}/franchise-signage)`,
    `- [Sign permits by jurisdiction](${B}/sign-permits)`,
    `- [Sign permit finder](${B}/tools/sign-permit-finder): pick a Houston-area city to see which office issues the sign permit and its stated review time`,
    `- [How a sign project works: survey, permit, build, install](${B}/sign-process)`,
    `- [Retail and office building signs](${B}/retail-and-office-signs)`,
    `- [Shopping center and multi-tenant signs](${B}/shopping-center-signs)`,
    `- [Customer reviews](${B}/reviews)`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.name}](${B}/services/${s.slug}): ${s.metaDescription || ""}`),
    "",
    "## Typical installed price ranges (Houston)",
    "",
    ...PRICING.map((row) => `- ${row.label}: ${formatRange(row)}; typical timeline ${row.timeline} from approved design, permit wait included`),
    "",
    "## Service areas",
    "",
    ...markets.map((m) => `- [Signs in ${m.cityState}](${B}/locations/${m.slug})`),
    "",
    `## Completed jobs: ${jobs.length} of our ${getPortfolio().length} portfolio installs have a page with sizes and materials from the permit drawing`,
    "",
    ...jobs.map((p) => `- [${p.title}, ${p.location}](${B}/portfolio/${p.id}): ${getCase(p.id).summary}`),
    "",
    "## Guides & articles",
    "",
    `- [Free sign guides](${B}/guides)`,
    ...posts.map((p) => `- [${p.title}](${B}/blog/${p.slug})`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
