import Link from "next/link";
import { BUSINESS, CREDENTIALS } from "@/data/business";
import { PRICING } from "@/data/pricing";
import PhoneLink from "@/components/PhoneLink";
import LeadForm from "@/components/LeadForm";
import Faq from "@/components/Faq";
import TrustFacts from "@/components/TrustFacts";
import ReviewedBy from "@/components/ReviewedBy";

// "Who handles the sign permit and installation, start to finish?" is a
// question buyers ask AI assistants, and we had no page that answered it
// (see _project/CHATGPT-RANKING-VS-4D-2026-11-30.md). Every step below matches
// the owner-corrected sales process: call, site survey, mockup with the
// itemized estimate, approvals, permit, build, install. Permit facts are the
// verified ones from /sign-permits; specs come from our permit drawings.

export const metadata = {
  title: "Sign Permits and Installation in Houston, Start to Finish",
  description:
    "How a sign project works in Houston: site survey, design mockup, landlord approval, city permit, fabrication, and installation, all by one licensed company.",
  alternates: { canonical: "/sign-process" },
};

const STAGES = [
  {
    h: "We call you and confirm the fit",
    who: "Us",
    you: "Send a photo of the building and your logo.",
    p: "You send a photo and a few details. We review them and call you, usually within one business day, to confirm what you need and that we are the right company for it.",
  },
  {
    h: "Free site survey",
    who: "Us",
    you: "Meet us on site, or give us access.",
    p: "We come to the building and take exact measurements. We check the wall or the ground, the mounting surface, the power, and how the sign will be seen from the road.",
  },
  {
    h: "Design mockup with an itemized estimate",
    who: "Us",
    you: "Review it and ask for changes.",
    p: "You see the sign on a photo of your own building, sized to the survey. The estimate comes with it and lists design, the permit, fabrication, and installation as separate lines.",
  },
  {
    h: "Landlord approval",
    who: "You sign, we prepare",
    you: "Send us the lease sign criteria.",
    p: "Most shopping centers and office buildings have sign criteria, and the landlord has to approve the design. We help with landlord approvals: we design inside the criteria and prepare the drawing the landlord needs.",
  },
  {
    h: "Permit with the right office",
    who: "Us",
    you: "Nothing.",
    p: "Who issues the permit depends on the address. It can be the City of Houston, a suburb's own permit office, or Harris County in unincorporated areas. We prepare the permit drawings and submit them. Lit signs usually need an electrical permit too.",
  },
  {
    h: "Built in our Houston shop",
    who: "Us",
    you: "Nothing.",
    p: "We cut, bend, wire, and paint the sign ourselves. Lit signs use UL-listed LED power supplies and are built to be UL 48 listed and labeled for exterior use. Every lit sign is tested before it leaves the shop.",
  },
  {
    h: "Installed by our own crew",
    who: "Us",
    you: "Give us access on install day.",
    p: "The people who built the sign install it. We own our lifts and cranes, so the install date does not depend on a rental or a subcontractor. We mount the sign, wire it, seal the wall, and check it lit.",
  },
  {
    h: "Inspection and warranty",
    who: "Us",
    you: "Call us if anything fails.",
    p: "We see the job through inspection. New signs carry a 5-year warranty on materials and workmanship, lighting included. If something fails later, you call the people who built it.",
  },
];

const FAQS = [
  {
    q: "Who pulls the sign permit in Houston?",
    a: "We do. In the City of Houston, most sign permits are issued only to licensed sign contractors. We prepare the drawings and submit them to the office that covers your address.",
  },
  {
    q: "How long does a sign permit take in Houston?",
    a: "The City of Houston's stated processing time is 4 to 11 business days. Harris County states 3 to 5 business days for plan review in unincorporated areas. Other cities do not publish a time.",
  },
  {
    q: "How long does the whole project take?",
    a: "We install channel letter and storefront signs 4 to 5 weeks after the permit is approved. Counting the permit wait, a channel letter project typically takes 6 to 8 weeks from approved design. Monument signs take longer, 10 to 12 weeks. The size of the sign does not change the timeline.",
  },
  {
    q: "Do you use subcontractors to install?",
    a: "No. Our own crew installs every sign, with lifts and cranes we own.",
  },
  {
    q: "Are you licensed to wire and install electric signs?",
    a: "Yes. We hold Texas Electrical Sign Contractor license #19244 from the Texas Department of Licensing and Regulation, with a Master Electrician on staff, and we are bonded and insured.",
  },
  {
    q: "Do I pay for the site survey or the mockup?",
    a: "No. The site survey, the design mockup, and the itemized estimate are free.",
  },
];

export default function SignProcessPage() {
  const letters = PRICING.find((r) => r.serviceSlug === "channel-letters");
  const monument = PRICING.find((r) => r.serviceSlug === "monument-signs");

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BUSINESS.url },
      { "@type": "ListItem", position: 2, name: "How a sign project works", item: `${BUSINESS.url}/sign-process` },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Sign permits and installation in Houston, start to finish
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            One company surveys the site, designs the sign, gets it approved, builds it, and
            installs it. Here is what happens at each stage, and who does it.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/quote" className="btn btn-primary">Get My Free Quote</Link>
            <PhoneLink className="btn btn-outline-light" label={`Call ${BUSINESS.phone}`} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="answer-block">
          <p>
            Houston Sign Crafters handles a sign project from the first call to the final
            inspection. We survey the site, design the sign, help with the landlord&apos;s approval,
            pull the permit, build the sign in our Houston shop, and install it with our own crew
            and equipment. {CREDENTIALS.sentence}
          </p>
        </div>
        <ReviewedBy />
        <TrustFacts className="mt-8" />
      </section>

      <section className="bg-cloud">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">The stages, in order</h2>
          <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {STAGES.map((s) => (
              <div key={s.h}>
                <h3 className="text-xl font-semibold text-ink">{s.h}</h3>
                <p className="mt-2 leading-relaxed text-steel">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-bold text-ink">Who does what</h2>
        <table className="mt-6 w-full border-collapse text-left text-[15px]">
          <thead className="hidden sm:table-header-group">
            <tr className="border-b-2 border-ink">
              <th scope="col" className="py-2.5 pr-5 font-semibold text-ink">Stage</th>
              <th scope="col" className="py-2.5 pr-5 font-semibold text-ink">Who handles it</th>
              <th scope="col" className="py-2.5 font-semibold text-ink">What you do</th>
            </tr>
          </thead>
          <tbody>
            {STAGES.map((s) => (
              <tr key={s.h} className="block border-b border-fog py-3 align-top sm:table-row sm:py-0">
                <th scope="row" className="block pr-5 font-semibold text-ink sm:table-cell sm:py-3">{s.h}</th>
                <td className="block pr-5 pt-1 text-steel sm:table-cell sm:py-3">
                  <span className="font-medium text-ink sm:hidden">Who handles it: </span>{s.who}
                </td>
                <td className="block pt-1 text-steel sm:table-cell sm:py-3">
                  <span className="font-medium text-ink sm:hidden">What you do: </span>{s.you}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="bg-cloud">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">How long it takes</h2>
          <table className="mt-6 w-full border-collapse text-left text-[15px]">
            <tbody>
              {[
                ["Permit approval to install", "4 to 5 weeks for channel letters and storefront signs. We build the sign in our shop during this time. Monument signs take longer."],
                ["Channel letters and storefront signs", `${letters.timeline.replace("–", " to ")}, from approved design to installation.`],
                ["Monument signs", `${monument.timeline.replace("–", " to ")}, including engineering where the sign needs it.`],
                ["City of Houston permit", "4 to 11 business days is the city's stated processing time."],
                ["Harris County permit", "3 to 5 business days is the county's stated plan-review time."],
                ["Does a bigger sign take longer?", "No. The size of the sign does not change our timeline."],
              ].map(([label, value]) => (
                <tr key={label} className="block border-b border-fog py-3 align-top sm:table-row sm:py-0">
                  <th scope="row" className="block pr-5 font-semibold text-ink sm:table-cell sm:w-[38%] sm:py-3">{label}</th>
                  <td className="block pt-1 leading-relaxed text-steel sm:table-cell sm:py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-steel">
            Permit offices and their rules are listed on our{" "}
            <Link href="/sign-permits" className="font-medium text-signal-600 underline underline-offset-2 hover:text-ink">
              sign permits page
            </Link>
            , and our price ranges are on the{" "}
            <Link href="/pricing" className="font-medium text-signal-600 underline underline-offset-2 hover:text-ink">
              pricing page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="mb-6 text-3xl font-bold text-ink">Common questions</h2>
        <Faq items={FAQS} heading={null} />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14 sm:px-6">
        <h2 className="text-2xl font-bold text-ink">Start with a photo and an address</h2>
        <p className="mt-2 text-steel">
          We review it and call you, then come out for a free site survey.
        </p>
        <div className="mt-6">
          <LeadForm kind="quote" submitLabel="Get My Free Quote" />
        </div>
      </section>
    </main>
  );
}
