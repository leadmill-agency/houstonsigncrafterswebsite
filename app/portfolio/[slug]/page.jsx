import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BUSINESS } from "@/data/business";
import { getPortfolio } from "@/data/portfolio";
import { getCase, getCaseSlugs, caseHeading } from "@/data/case-studies";
import { getAllServices } from "@/data/services";
import { getAllMarkets } from "@/data/markets";
import FactsTable from "@/components/FactsTable";
import ReviewedBy from "@/components/ReviewedBy";
import TrustFacts from "@/components/TrustFacts";
import CTASection from "@/components/CTASection";

// One page per completed sign job. The photo and the name come from
// data/portfolio.js; the sizes, materials and electrical notes come from the
// permit drawing for that job (data/case-studies.js says where each came from).
// Facts only. A job without drawing facts gets no page.

const inlineLink = "font-medium text-ink underline decoration-fog underline-offset-2 hover:decoration-signal";

export function generateStaticParams() {
  return getCaseSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

function load(slug) {
  const job = getPortfolio().find((p) => p.id === slug);
  const c = getCase(slug);
  if (!job || !c) return null;
  return { job, c };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) return {};
  const { job, c } = found;
  const title = `${job.title} Sign in ${job.location}: ${job.signType}`;
  const description = c.summary.length > 158 ? `${c.summary.slice(0, 155).replace(/\s+\S*$/, "")}...` : c.summary;
  return {
    title,
    description,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: {
      title,
      description,
      url: `${BUSINESS.url}/portfolio/${slug}`,
      images: [{ url: job.imageSrc }],
    },
  };
}

export default async function JobPage({ params }) {
  const { slug } = await params;
  const found = load(slug);
  if (!found) notFound();
  const { job, c } = found;

  const service = getAllServices().find((s) => s.slug === c.service);
  const market = getAllMarkets().find((m) => m.cityState === job.location);
  const heading = caseHeading(job);

  // Other jobs worth a look: same city first, then the same kind of sign.
  const others = getPortfolio()
    .filter((p) => p.id !== job.id && getCase(p.id))
    .map((p) => ({ p, score: (p.location === job.location ? 2 : 0) + (p.category === job.category ? 1 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.p);

  const url = `${BUSINESS.url}/portfolio/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: heading,
    description: c.summary,
    url,
    mainEntityOfPage: url,
    image: `${BUSINESS.url}${job.imageSrc}`,
    author: { "@id": `${BUSINESS.url}/#business` },
    publisher: { "@id": `${BUSINESS.url}/#business` },
    about: [
      { "@type": "Thing", name: job.signType },
      { "@type": "Place", name: job.location },
    ],
    ...(c.published && { datePublished: c.published }),
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${BUSINESS.url}/portfolio` },
      { "@type": "ListItem", position: 3, name: job.title, item: url },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
          <div>
            <nav className="mb-5 text-sm text-white/60" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white">Home</Link>
              {" / "}
              <Link href="/portfolio" className="hover:text-white">Portfolio</Link>
              {" / "}
              <span className="text-white/80">{job.title}</span>
            </nav>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">{heading}</h1>
            <p className="mt-4 max-w-xl text-lg text-white/80">{job.description}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/quote" className="btn btn-primary">Get My Free Quote</Link>
              <Link href="/portfolio" className="btn btn-outline-light">See More of Our Work</Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-sm">
            <Image
              src={job.imageSrc}
              alt={`${job.signType} for ${job.title} in ${job.location}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              style={job.objectPosition ? { objectPosition: job.objectPosition } : undefined}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="answer-block">
          <p>{c.summary}</p>
        </div>
        <ReviewedBy />

        <h2 className="mt-12 text-3xl font-bold text-ink">The sign</h2>
        <FactsTable rows={c.facts} />
        {c.signs && c.signs.length > 1 && (
          <>
            <h3 className="mt-10 text-xl font-semibold text-ink">Each sign on this job</h3>
            <FactsTable columns={["Sign", "Type", "Size", "Area"]} rows={c.signs} />
          </>
        )}
        <p className="mt-4 text-sm leading-relaxed text-steel">
          Sizes and materials are taken from the permit drawing we prepared for this job{c.drawn ? `, dated ${c.drawn}` : ""}.
        </p>
      </section>

      {c.specs && c.specs.length > 0 && (
        <section className="bg-cloud">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
            <h2 className="text-3xl font-bold text-ink">How it is built</h2>
            <FactsTable rows={c.specs} />
            {c.electrical && c.electrical.length > 0 && (
              <>
                <h3 className="mt-10 text-xl font-semibold text-ink">Power and code</h3>
                <FactsTable rows={c.electrical} />
              </>
            )}
          </div>
        </section>
      )}

      {c.story && c.story.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">How the job went</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-steel">
            {c.story.map((para) => (
              <p key={para.slice(0, 40)}>{para}</p>
            ))}
          </div>
        </section>
      )}

      <section className={c.story && c.story.length > 0 ? "bg-cloud" : ""}>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">Who did the work</h2>
          <p className="mt-5 text-lg leading-relaxed text-steel">
            {c.made || "We drew this sign, built it in our Houston shop, and installed it with our own crew."}{" "}
            {c.permit ? `${c.permit} ` : ""}
            You can read how a project runs from survey to install on our{" "}
            <Link href="/sign-process" className={inlineLink}>sign process page</Link>
            {service && (
              <>
                , and what this kind of sign involves on our{" "}
                <Link href={`/services/${service.slug}`} className={inlineLink}>{service.name.toLowerCase()} page</Link>
              </>
            )}
            {market && (
              <>
                . We also have a page on{" "}
                <Link href={`/locations/${market.slug}`} className={inlineLink}>signs in {market.city}</Link>
              </>
            )}
            .
          </p>
          <TrustFacts className="mt-7" />
        </div>
      </section>

      {others.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">More jobs like this one</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {others.map((p) => (
              <Link key={p.id} href={`/portfolio/${p.id}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-cloud">
                  <Image
                    src={p.imageSrc}
                    alt={`${p.signType} for ${p.title} in ${p.location}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    style={p.objectPosition ? { objectPosition: p.objectPosition } : undefined}
                  />
                </div>
                <h3 className="mt-3 text-lg font-semibold text-ink group-hover:text-signal-600">{p.title}</h3>
                <p className="mt-1 text-sm text-steel">{p.signType}, {p.location}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CTASection
        title="Want a sign like this one?"
        subtitle="Send us a photo of your building and your logo. We will call you, usually within one business day."
      />
    </main>
  );
}
