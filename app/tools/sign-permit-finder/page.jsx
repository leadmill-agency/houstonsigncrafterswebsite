import Link from "next/link";
import { BUSINESS } from "@/data/business";
import { JURISDICTIONS, reviewTime } from "@/data/permits";
import FactsTable from "@/components/FactsTable";
import PermitFinder from "@/components/PermitFinder";
import ReviewedBy from "@/components/ReviewedBy";

// Free tool: pick a city or area, see who issues the sign permit there and the
// stated review time. Every fact comes from data/permits.js, the same data the
// /sign-permits page renders. Never add a time, fee or rule here that is not
// in that file. The only call to action is the /quote link, and the page fires
// no lead or conversion event (weekly-aeo RUNBOOK, free tools rule).

export const metadata = {
  title: "Houston Area Sign Permit Finder",
  description:
    "Pick your city to see which office issues your sign permit and its stated review time. Covers Houston, Katy, Sugar Land, The Woodlands, Pearland, Pasadena, Spring and Cypress.",
  alternates: { canonical: "/tools/sign-permit-finder" },
};

const LINK = "font-medium text-ink underline decoration-fog underline-offset-2 hover:decoration-signal";

export default function SignPermitFinderPage() {
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
      { "@type": "ListItem", position: 2, name: "Sign Permits by Jurisdiction", item: `${BUSINESS.url}/sign-permits` },
      { "@type": "ListItem", position: 3, name: "Sign Permit Finder", item: `${BUSINESS.url}/tools/sign-permit-finder` },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Sign permit finder for Houston area cities</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Pick where the sign is going. You will see which office issues the permit and the
            review time that office states.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="answer-block">
          <p>
            Who issues your sign permit depends on the address. Inside Houston it is the
            city&apos;s Sign Administration, which states 4 to 11 business days. In unincorporated
            Harris County, which covers most of Spring and Cypress, it is the county, which states
            3 to 5 business days. Katy, Sugar Land, Pearland and Pasadena each run their own
            permit office, and The Woodlands uses covenant review. Those five do not publish a
            review time.
          </p>
        </div>
        <ReviewedBy />

        <div className="mt-10">
          <PermitFinder />
        </div>
      </section>

      <section className="bg-cloud">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <h2 className="text-2xl font-bold text-ink">Every office in one table</h2>
          <FactsTable
            columns={["Where", "Who issues the permit", "Stated review time"]}
            rows={JURISDICTIONS.map((j) => [j.name, j.authority, reviewTime(j.id)])}
          />
          <p className="mt-6 max-w-2xl leading-relaxed text-steel">
            &quot;Not published&quot; means the office does not state a review time, so we do not
            guess one. Our{" "}
            <Link href="/sign-permits" className={LINK}>sign permits page for Houston and the surrounding cities</Link>{" "}
            has the full detail for each office.
          </p>
          <p className="mt-6 text-xs leading-relaxed text-steel">
            These facts were read from each office&apos;s official published sources in August
            2026. Rules change, so confirm current requirements with the issuing office.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-bold text-ink">We submit the permit as part of the job</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-steel">
          We prepare permit-ready drawings, submit them to the right office and install after
          approval. Your landlord&apos;s sign criteria apply on top of the city or county rules,
          so we confirm those first.
        </p>
        <div className="mt-6">
          <Link href="/quote" className="btn btn-primary">Get My Quote</Link>
        </div>
      </section>
    </main>
  );
}
