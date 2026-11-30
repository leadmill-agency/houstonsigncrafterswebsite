import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/data/business";
import { getPortfolio } from "@/data/portfolio";
import LeadForm from "@/components/LeadForm";
import PhoneLink from "@/components/PhoneLink";
import Faq from "@/components/Faq";
import ReviewedBy from "@/components/ReviewedBy";
import TrustFacts from "@/components/TrustFacts";

// Shared template for the buyer-type pages (/general-contractors,
// /property-managers, /franchise-signage) — data from data/audiences.js.
export default function AudiencePage({ audience }) {
  // Keep the order given in the data file, so the most relevant job leads.
  const all = getPortfolio();
  const portfolio = (audience.portfolioIds || []).map((id) => all.find((p) => p.id === id)).filter(Boolean);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
      { "@type": "ListItem", position: 2, name: audience.name, item: `${BUSINESS.url}/${audience.slug}` },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <h1 className="mt-1 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {audience.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">{audience.intro}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/quote" className="btn btn-primary">Get My Quote in 1 Business Day</Link>
            <PhoneLink className="btn btn-outline-light" label={`Call ${BUSINESS.phone}`} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="answer-block">
          <p>{audience.answer}</p>
        </div>
        {/* Pages added after 2026-11-25 set reviewedBy: false until the owner
            decides whether the named-reviewer line stays (he asked for his name
            off the homepage that day). */}
        {audience.reviewedBy !== false && <ReviewedBy />}
        <TrustFacts className="mt-8" />
      </section>

      <section className="bg-cloud">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">How we work with {audience.name.toLowerCase()}</h2>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {audience.pains.map((item) => (
              <div key={item.h} className="">
                <h3 className="text-lg font-semibold text-ink">{item.h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{item.p}</p>
                {item.link && (
                  <Link
                    href={item.link.href}
                    className="mt-2 inline-block text-sm font-semibold text-signal-600 underline decoration-fog underline-offset-2 hover:decoration-signal"
                  >
                    {item.link.label} →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {portfolio.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">{audience.workHeading || "Relevant work"}</h2>
          <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.map((p) => (
              <figure key={p.id}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-cloud">
                  <Image
                    src={p.imageSrc}
                    alt={`${p.signType} for ${p.title} in ${p.location}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                    style={p.objectPosition ? { objectPosition: p.objectPosition } : undefined}
                  />
                </div>
                <figcaption className="mt-3">
                  <span className="block font-semibold text-ink">{p.title}</span>
                  <span className="block text-sm text-steel">{p.signType} · {p.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <Link href="/portfolio" className="mt-8 inline-block font-semibold text-signal-600 underline underline-offset-2 hover:text-ink">
            See the full portfolio
          </Link>
        </section>
      )}

      {audience.facts && (
        <section className="mx-auto max-w-4xl px-4 pb-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">{audience.facts.heading}</h2>
          <table className="mt-6 w-full border-collapse text-left text-[15px]">
            <tbody>
              {audience.facts.rows.map(([label, value]) => (
                <tr key={label} className="block border-b border-fog py-3 align-top sm:table-row sm:py-0">
                  <th scope="row" className="block pr-5 font-semibold text-ink sm:table-cell sm:w-[34%] sm:py-3">{label}</th>
                  <td className="block pt-1 leading-relaxed text-steel sm:table-cell sm:py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {audience.facts.link && (
            <p className="mt-4 text-sm text-steel">
              <Link href={audience.facts.link.href} className="font-medium text-signal-600 underline underline-offset-2 hover:text-ink">
                {audience.facts.link.label}
              </Link>
            </p>
          )}
        </section>
      )}

      <section className="bg-cloud">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="mb-6 text-3xl font-bold text-ink">Common questions</h2>
          <Faq items={audience.faqs} heading={null} />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-ink">Start with a photo and an address</h2>
        <p className="mt-2 text-steel">
          Itemized written quote (design, permit, build, install) within one business day.
        </p>
        <div className="mt-6">
          <LeadForm kind="quote" submitLabel="Get My Quote" />
        </div>
      </section>
    </main>
  );
}
