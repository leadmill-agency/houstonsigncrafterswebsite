import Link from "next/link";
import { CREDENTIALS } from "@/data/business";
import CTASection from "@/components/CTASection";
import TrustFacts from "@/components/TrustFacts";

export const metadata = {
  title: "About Us",
  description:
    "Houston Sign Crafters is a family-owned Houston sign company. Texas electrical sign contractor license #19244, bonded and insured, with our own shop, crew, lifts and cranes.",
  alternates: { canonical: "/about" },
};

// Facts on this page are owner-confirmed (CREDENTIALS in data/business.js) or
// already published elsewhere on the site. The owner is not named here.
const FACTS = [
  ["What we are", "A family-owned, locally owned sign company in Houston, Texas. We design, build, permit, and install commercial signs."],
  ["Legal name", "IMEX Enterprises LLC, operating as Houston Sign Crafters."],
  ["Licensed", "Texas Electrical Sign Contractor license #19244, issued by the Texas Department of Licensing and Regulation (TDLR), with a Master Electrician on staff. Anyone can check it on the state's license search."],
  ["Bonded and insured", "Yes. Ask us for proof of insurance before work starts."],
  ["Our shop", "1359 E 40th St, Houston, TX 77022. Signs are cut, bent, wired, and painted here."],
  ["Our crew and equipment", "Our own crew installs every sign. We own our lifts and cranes."],
  ["Built to", "UL-certified fabrication for lit signs."],
  ["Warranty", "5 years on materials and workmanship, lighting included."],
  ["Where we work", "The Houston metro, with local staff in San Antonio and Austin."],
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            A family-owned Houston sign company
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            We design, build, permit, and install commercial signs with our own people, in our own
            shop, using our own equipment.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="answer-block">
          <p>{CREDENTIALS.sentence} Every sign we make is built in our Houston shop and carries a 5-year warranty.</p>
        </div>
        <TrustFacts className="mt-8" />

        <div className="prose-content mt-12">
          <h2>Who you deal with</h2>
          <p>
            When you call, a sign maker answers. Most days that is our owner. The same people who
            quote your job design it, build it, and install it, so nothing gets lost between a
            salesperson and a shop.
          </p>

          <h2>What we make</h2>
          <p>
            Our work is exterior business signage:{" "}
            <Link href="/services/channel-letters">channel letter signs</Link>,{" "}
            <Link href="/services/storefront-signs">storefront signs</Link>,{" "}
            <Link href="/services/monument-signs">monument signs</Link>, and{" "}
            <Link href="/services/pole-signs">pole and pylon signs</Link>. We also build{" "}
            <Link href="/services/interior-signs">lobby and interior signs</Link> and{" "}
            <Link href="/services/awnings-canopies">commercial awnings and canopies</Link>, and we{" "}
            <Link href="/services/sign-repair">repair signs</Link>, including ones other companies
            built.
          </p>

          <h2>How we work</h2>
          <p>
            We call you to confirm the project is a fit, then come out for a free site survey.
            After the survey you get a design mockup on a photo of your building, with an itemized
            estimate. We help with your landlord&apos;s approval, pull the permit, build the sign, and
            install it. The full walk-through is on our{" "}
            <Link href="/sign-process">sign process page</Link>.
          </p>

          <h2>Why being licensed matters</h2>
          <p>
            A lit sign is electrical work. Texas licenses the companies that wire and install
            electric signs, and in the City of Houston most sign permits are issued only to licensed
            sign contractors. Hiring a licensed, bonded and insured company protects you if
            something goes wrong on your property.
          </p>
        </div>
      </section>

      <section className="bg-cloud">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-ink">The facts</h2>
          <table className="mt-6 w-full border-collapse text-left text-[15px]">
            <tbody>
              {FACTS.map(([label, value]) => (
                <tr key={label} className="block border-b border-fog py-3 align-top sm:table-row sm:py-0">
                  <th scope="row" className="block pr-5 font-semibold text-ink sm:table-cell sm:w-[30%] sm:py-3">{label}</th>
                  <td className="block pt-1 leading-relaxed text-steel sm:table-cell sm:py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-steel">
            See what customers say on our{" "}
            <Link href="/reviews" className="font-medium text-signal-600 underline underline-offset-2 hover:text-ink">reviews page</Link>
            , and the work itself in our{" "}
            <Link href="/portfolio" className="font-medium text-signal-600 underline underline-offset-2 hover:text-ink">portfolio</Link>.
          </p>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
