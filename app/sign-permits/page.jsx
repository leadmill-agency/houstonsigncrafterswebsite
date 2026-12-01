import Link from "next/link";
import { BUSINESS } from "@/data/business";
import { JURISDICTIONS } from "@/data/permits";
import PhoneLink from "@/components/PhoneLink";
import ReviewedBy from "@/components/ReviewedBy";

// Sign permits by jurisdiction — the topical-authority anchor page. EVERY fact
// below was read from the official government/covenant source on 2026-08-23;
// sources are linked inline and listed at the bottom. Do not add claims that
// aren't in the cited sources (house rule). Only Houston + Harris County
// publish processing times — no times are stated for the others on purpose.

export const metadata = {
  title: "Houston Sign Permits: Rules, Fees, Times",
  description:
    "The City of Houston states 4 to 11 business days for a sign permit, with fees from about $69. See who issues permits in Katy, Sugar Land and Harris County.",
  alternates: { canonical: "/sign-permits" },
};


export default function SignPermitsPage() {
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
      { "@type": "ListItem", position: 2, name: "Sign Permits by Jurisdiction", item: `${BUSINESS.url}/sign-permits` },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Sign permits in Houston &amp; the surrounding cities: who issues what
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Every jurisdiction in the metro runs sign permits differently: different office,
            different code, different quirks. Here's the map, sourced from each authority's own
            published rules.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="answer-block">
          <p>
            In the Houston metro, who issues your sign permit depends on the address: the City of
            Houston's Sign Administration (Chapter 46 of the Building Code, 4–11 business days),
            each suburb's own permit office (Katy, Sugar Land, Pearland, Pasadena), The Woodlands'
            covenant review committees, or Harris County itself for unincorporated areas like most
            of Spring and Cypress (3–5 business days). Most permanent signs need a permit, most
            jurisdictions require a licensed sign contractor, and illuminated signs usually add an
            electrical permit. We handle the correct jurisdiction's process as part of every job.
          </p>
        </div>
        <ReviewedBy />

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <caption className="sr-only">Sign permit authorities by jurisdiction</caption>
            <thead>
              <tr className="border-b-2 border-ink text-left">
                <th className="py-2.5 pr-4 font-semibold text-ink">Where</th>
                <th className="py-2.5 pr-4 font-semibold text-ink">Who reviews it</th>
                <th className="py-2.5 font-semibold text-ink">Stated processing time</th>
              </tr>
            </thead>
            <tbody>
              {JURISDICTIONS.map((j) => (
                <tr key={j.id} className="border-b border-fog align-top">
                  <th scope="row" className="py-2.5 pr-4 text-left font-medium text-ink">
                    <a href={`#${j.id}`} className="underline decoration-fog underline-offset-2 hover:decoration-signal">{j.name}</a>
                  </th>
                  <td className="py-2.5 pr-4 text-steel">{j.authority}</td>
                  <td className="py-2.5 text-steel">
                    {j.id === "houston" ? "4–11 business days" : j.id === "harris-county" ? "3–5 business days" : "Not published"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {JURISDICTIONS.map((j, i) => (
        <section key={j.id} id={j.id} className={i % 2 === 0 ? "bg-cloud" : ""}>
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
            <h2 className="text-2xl font-bold text-ink">{j.name}</h2>
            <p className="mt-1 text-sm font-semibold text-signal-600">{j.authority}</p>
            <ul className="mt-4 space-y-2.5">
              {j.facts.map((f) => (
                <li key={f.slice(0, 40)} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-steel">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 bg-signal" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-steel">
              Official sources:{" "}
              {j.links.map((l, k) => (
                <span key={l.url}>
                  {k > 0 && " · "}
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="underline decoration-fog underline-offset-2 hover:decoration-signal">
                    {l.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-bold text-ink">The part nobody tells you</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-steel">
          City code is only half the approval. Your landlord's sign criteria (letter style, colors,
          mounting) apply on top of everything above, and a sign can pass the city and still get
          rejected by the property. The order that avoids paying for a sign twice: lease criteria
          first, jurisdiction rules second, permit approval third, fabrication last. That's the
          order we run on every job: we confirm the criteria, prepare permit-ready drawings, submit
          to the right office above, and install after approval.
        </p>
        <p className="mt-3 max-w-2xl leading-relaxed text-steel">
          The permit is one stage of the job. Our{" "}
          <Link href="/sign-process" className="font-medium text-ink underline decoration-fog underline-offset-2 hover:decoration-signal">sign process page</Link>{" "}
          shows every stage and who handles it. The permit package depends on the sign. See what goes into{" "}
          <Link href="/services/channel-letters" className="font-medium text-ink underline decoration-fog underline-offset-2 hover:decoration-signal">channel letter signs</Link>,{" "}
          <Link href="/services/monument-signs" className="font-medium text-ink underline decoration-fog underline-offset-2 hover:decoration-signal">monument signs</Link>, and{" "}
          <Link href="/services/pole-signs" className="font-medium text-ink underline decoration-fog underline-offset-2 hover:decoration-signal">pole and pylon signs</Link>.{" "}
          To look up one city quickly, use the{" "}
          <Link href="/tools/sign-permit-finder" className="font-medium text-ink underline decoration-fog underline-offset-2 hover:decoration-signal">sign permit finder</Link>.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/quote" className="btn btn-primary">Get My Permit-Ready Quote</Link>
          <PhoneLink className="btn btn-outline-dark" label={`Call ${BUSINESS.phone}`} />
          <Link href="/guides/sign-permitting-checklist" className="btn btn-outline-dark">Free Permitting Checklist</Link>
        </div>
        <p className="mt-8 text-xs leading-relaxed text-steel">
          Facts on this page were read from each authority's official published sources (linked
          above) in August 2026. Rules change, so always confirm current requirements with the issuing
          office, or let us do it as part of your project.
        </p>
      </section>
    </main>
  );
}
