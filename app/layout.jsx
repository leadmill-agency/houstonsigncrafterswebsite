import { Oswald, Public_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FooterGate from "@/components/FooterGate";
import MobileCallBar from "@/components/MobileCallBar";
import Analytics from "@/components/Analytics";
import MetaPixel from "@/components/MetaPixel";
import RB2B from "@/components/RB2B";
import { GTMHead, GTMBody } from "@/components/GTM";
import AttributionCapture from "@/components/AttributionCapture";
import OpenAIPixel from "@/components/OpenAIPixel";
import { BUSINESS, SERVICE_AREAS, REVIEWER, CREDENTIALS } from "@/data/business";

// Oswald = condensed, signage-style display face for headlines (reads like
// fabricated channel lettering). Public Sans = sturdy, plain-spoken body grotesk.
const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const publicSans = Public_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: {
    default: "Houston Sign Crafters | Channel Letters, Monument & Pole Signs in Houston",
    template: "%s | Houston Sign Crafters",
  },
  description:
    "Houston sign company building channel letters, monument signs, and pole signs in our own shop, with permits and install handled. Free quote in 1 business day.",
  robots: "index, follow",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    title: "Houston Sign Crafters | Channel Letters, Monument & Pole Signs in Houston",
    description:
      "Channel letters, monument signs, pole signs, and storefront signs, designed, built, permitted, and installed by one Houston team.",
    url: BUSINESS.url,
  },
  twitter: { card: "summary_large_image" },
  other: { "geo.region": "US-TX", "geo.placename": "Houston, Texas" },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
};

export default function RootLayout({ children }) {
  // Site-wide LocalBusiness schema with a stable @id so every page resolves to
  // one entity (playbook Part 1.3). Address/geo/sameAs come from data/business.js
  // — fill in the real values before launch.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BUSINESS.url}/#business`,
    name: BUSINESS.name,
    url: BUSINESS.url,
    image: `${BUSINESS.url}/logo.png`,
    logo: `${BUSINESS.url}/logo.png`,
    description:
      "Custom sign company in Houston, TX: channel letters, storefront, monument, and pylon signs, with in-house design, permitting, fabrication, and installation. Licensed Texas electrical sign contractor, bonded and insured.",
    telephone: BUSINESS.phoneHref.replace("tel:", ""),
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    address: { "@type": "PostalAddress", ...BUSINESS.address },
    geo: { "@type": "GeoCoordinates", latitude: BUSINESS.geo.latitude, longitude: BUSINESS.geo.longitude },
    openingHoursSpecification: BUSINESS.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "City", name })),
    sameAs: BUSINESS.sameAs,
    legalName: CREDENTIALS.license.legalEntity,
    founder: { "@id": REVIEWER.id },
    // State licence, checked against TDLR's public search (data/business.js CREDENTIALS).
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `${CREDENTIALS.license.name} License`,
      recognizedBy: { "@type": "GovernmentOrganization", name: CREDENTIALS.license.authority },
      ...(CREDENTIALS.license.number && { identifier: CREDENTIALS.license.number }),
    },
    ...(BUSINESS.reviews?.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: String(BUSINESS.reviews.rating),
            reviewCount: String(BUSINESS.reviews.countNumeric),
            bestRating: "5",
          },
        }
      : {}),
  };

  // WebSite entity so AI/search systems resolve the site itself (not just the
  // business) as a named entity, tied to the LocalBusiness via publisher @id.
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BUSINESS.url}/#website`,
    url: BUSINESS.url,
    name: BUSINESS.name,
    publisher: { "@id": `${BUSINESS.url}/#business` },
  };

  // Named reviewer as a Person entity (AI-search playbook Section 2). Pages and
  // articles reference it by @id; the visible line is components/ReviewedBy.jsx.
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": REVIEWER.id,
    name: REVIEWER.name,
    jobTitle: REVIEWER.jobTitle,
    url: REVIEWER.url,
    worksFor: { "@id": `${BUSINESS.url}/#business` },
  };

  return (
    <html lang="en" className={`${oswald.variable} ${publicSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <GTMHead />
        <OpenAIPixel />
        <Analytics />
        <MetaPixel />
        <RB2B />
      </head>
      <body className="font-sans antialiased">
        <GTMBody />
        <AttributionCapture />
        <Nav />
        {children}
        <FooterGate>
          <Footer />
        </FooterGate>
        <MobileCallBar />
      </body>
    </html>
  );
}
