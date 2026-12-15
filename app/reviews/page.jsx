import Link from "next/link";
import { BUSINESS, reviewsAsOf } from "@/data/business";
import { TESTIMONIALS } from "@/data/testimonials";
import PhoneLink from "@/components/PhoneLink";
import TrustFacts from "@/components/TrustFacts";

// Real reviews only, word for word from our Google listing (data/testimonials.js).
// The rating and count come from BUSINESS.reviews (the live Google listing, read
// 2026-11-30) and the page links straight to that listing so anyone can check.

export const metadata = {
  title: "Houston Sign Crafters Reviews",
  description:
    "Reviews of Houston Sign Crafters from Houston business owners, quoted word for word from our Google listing, with a link to read them all.",
  alternates: { canonical: "/reviews" },
};

const GOOGLE_LISTING = BUSINESS.sameAs.find((u) => u.includes("maps.google.com"));

export default function ReviewsPage() {
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
      { "@type": "ListItem", position: 2, name: "Reviews", item: `${BUSINESS.url}/reviews` },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            What Houston business owners say about us
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            We hold {BUSINESS.reviews.rating.toFixed(1)} stars from {BUSINESS.reviews.count} reviews on Google, as of{" "}
            {reviewsAsOf()}. The reviews below are quoted word for word from that listing, and you can
            read every one there.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {GOOGLE_LISTING && (
              <a href={GOOGLE_LISTING} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Read Our Reviews on Google
              </a>
            )}
            <PhoneLink className="btn btn-outline-light" label={`Call ${BUSINESS.phone}`} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="flex flex-col bg-white p-7">
              <div className="flex gap-0.5 text-signal" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm text-steel">
                <span className="font-semibold text-ink">{t.name}</span> · {t.platform} review
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-cloud">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">What stands behind the work</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-steel">
            A review tells you how one job went. These are the things that hold for every job.
          </p>
          <TrustFacts className="mt-6" />
          <p className="mt-8 text-steel">
            See the signs themselves in our{" "}
            <Link href="/portfolio" className="font-medium text-signal-600 underline underline-offset-2 hover:text-ink">
              portfolio
            </Link>
            , or read{" "}
            <Link href="/sign-process" className="font-medium text-signal-600 underline underline-offset-2 hover:text-ink">
              how a sign project works
            </Link>
            .
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/quote" className="btn btn-primary">Get My Free Quote</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
