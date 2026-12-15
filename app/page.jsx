import Link from "next/link";
import Image from "next/image";
import { getAllMarkets } from "@/data/markets";
import { BUSINESS } from "@/data/business";
import { HOME_FAQS } from "@/data/faqs";
import PhoneLink from "@/components/PhoneLink";
import ClientLogos from "@/components/ClientLogos";
import LeadForm from "@/components/LeadForm";
import TrustBar from "@/components/TrustBar";
import OfferBadge from "@/components/OfferBadge";
import PortfolioGallery from "@/components/PortfolioGallery";
import { HOME_GALLERY_CURATED } from "@/data/home-gallery";
import { PRICING, formatRange } from "@/data/pricing";
import Faq from "@/components/Faq";
import Testimonials from "@/components/Testimonials";
import PORTFOLIO from "@/data/portfolio";
import TrustFacts from "@/components/TrustFacts";

// Hero + closing band use real HSC installs, not stock. The hero is the Slick
// City install photo the owner picked on 2026-12-02 (raw phone photo from the
// job, Signs/.../Raw Installs/Client Sorted/Slick City). Swap it for a photo of
// an installer in the bucket at the letters when he has one.
const HERO_IMG = "/portfolio/extra/slick-city-install-dusk.jpg";
const CLOSING_IMG = "/portfolio/emporium.jpg";

const WHAT_YOU_GET = [
  { t: "A real design mockup", b: "Your sign rendered on a photo of your actual building. You see it before you commit to anything." },
  { t: "UL-certified fabrication", b: "Built in our Houston shop with weather-rated materials and LEDs made to take the Gulf Coast heat." },
  { t: "Permits, handled", b: "We pull the city permits and check your landlord's sign criteria so it passes inspection the first time." },
  { t: "Licensed installation", b: "Our own crew mounts it, wires it, and cleans up. No subcontractor roulette." },
  { t: "A 5-year warranty", b: "Materials and workmanship, lighting included. If something fails, you call the people who built it." },
];

const STEPS = [
  { title: "Send us what you've got", body: "A photo of your storefront and your logo is enough to start. We'll tell you what'll work, and what the city and your landlord will let you put up." },
  { title: "We mock it up", body: "You see the sign on your own building before we cut a thing. Hate it? Change it. It's just pixels at this stage." },
  { title: "We build it & permit it", body: "Fabrication starts in our shop while we handle the City paperwork. No surprise “that's not to code” after the money's spent." },
  { title: "We put it up", body: "Our licensed crew installs it, wires it, and makes sure it passes inspection. Then it's yours, warrantied for five years." },
];

// Inline text links inside body copy on light backgrounds.
const inlineLink = "font-medium text-ink underline decoration-fog underline-offset-2 hover:decoration-signal";


export default function HomePage() {
  const markets = getAllMarkets();
  const { team } = BUSINESS;

  return (
    <main>
      {/* Hero */}
      {/* Hero (owner 2026-12-02): he called the old background photo "terrible" and
          asked for the look of cabanapools.com: one photo of real work on the right,
          the headline on the left, the form under it. He picked the Slick City
          install shot (our lift and truck under the sign) and asked that the form
          keep name, email, phone, a photo and a short description. On phones the
          photo comes after the form. The whole form still fits one laptop
          screen: re-measure at 1366x650 and 1440x765 after any change here. */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        {/* Phones and tablets (owner 2026-12-02: "mobile form fill out is still a
            scroll?", then "add the subtext below the headline and above the form"):
            headline, the sentence, then the form, with the form's button still on
            the first phone screen. The photo comes after the form. From lg up the
            photo fills the right 58%. The photo's wrappers must stay
            unpositioned so it can pin to the section on desktop. */}
        <div className="mx-auto max-w-6xl px-4 pb-4 pt-5 sm:px-6 sm:pb-8 lg:flex lg:min-h-[min(calc(100svh-8.5rem),47.5rem)] lg:items-center lg:py-3">
          <div className="flex w-full flex-col lg:max-w-[37rem]">
            {/* The claim leads; the SEO phrase lives in the first body sentence. */}
            <h1 className="text-3xl font-bold leading-[1.05] min-[430px]:text-4xl sm:text-6xl lg:text-5xl">Signs built in our own shop</h1>
            <p className="mt-2 text-[0.9375rem] leading-snug text-white/80 sm:mt-3 sm:text-lg sm:leading-normal lg:mt-2 lg:text-base">
              A Houston sign company that does the whole job:{" "}
              <Link href="/services/channel-letters" className="hover:underline hover:underline-offset-2">channel letters in Houston</Link>,{" "}
              <Link href="/services/monument-signs" className="hover:underline hover:underline-offset-2">monument signs</Link> and{" "}
              <Link href="/services/pole-signs" className="hover:underline hover:underline-offset-2">pole signs</Link>, built and installed by our own crew.
            </p>
            <div className="mt-4 lg:mt-3">
              <LeadForm
                kind="quote"
                submitLabel="Get My Free Quote"
                heading="Free design mockup in 1 business day"
                subheading="After a free site survey, with an itemized quote."
                messageLabel="Short description of your project"
                compact
                layout="hero"
              />
            </div>
            <div className="relative mt-5 h-56 overflow-hidden rounded-sm sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:mt-0 lg:h-auto lg:w-[58%] lg:rounded-none">
              <Image
                src={HERO_IMG}
                alt="The Slick City Action Park sign in Webster on install day, with our lift and truck under it"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-[50%_30%]"
              />
              <div className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/35 via-30% to-ink/0 lg:block" />
            </div>
            {/* Reviews and two facts. Hidden on short laptop screens so the form's
                button never drops below the fold; the header keeps Call Us Now. */}
            <div className="mt-4 lg:[@media(max-height:719px)]:hidden">
              <TrustBar tone="dark" points={["5-year warranty", "Built in Houston"]} oneLine />
              <OfferBadge tone="dark" className="mt-4" />
            </div>
          </div>
        </div>
      </section>

      <ClientLogos />

      {/* The work — image-only gallery */}
      <section className="bg-cloud">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl font-bold text-ink sm:text-5xl">See what we actually make</h2>
              {/* Count comes from data/portfolio.js so it stays true. Text links, not
                  image links: these are the contextual votes for the money pages and
                  the city pages (organic plan 2026-11-23). */}
              <p className="mt-2 max-w-2xl text-steel">
                Real custom signs we built and installed:{" "}
                <Link href="/services/channel-letters" className={inlineLink}>channel letter signs</Link>,{" "}
                <Link href="/services/monument-signs" className={inlineLink}>monument signs</Link>,{" "}
                <Link href="/services/pole-signs" className={inlineLink}>pylon signs</Link>, and{" "}
                <Link href="/services/storefront-signs" className={inlineLink}>storefront signs</Link>. Our portfolio shows{" "}
                {PORTFOLIO.length} installs across Houston,{" "}
                <Link href="/locations/sugar-land-tx" className={inlineLink}>Sugar Land</Link>,{" "}
                <Link href="/locations/katy-tx" className={inlineLink}>Katy</Link>,{" "}
                <Link href="/locations/spring-tx" className={inlineLink}>Spring</Link>,{" "}
                <Link href="/locations/cypress-tx" className={inlineLink}>Cypress</Link>,{" "}
                <Link href="/locations/the-woodlands-tx" className={inlineLink}>The Woodlands</Link>, and nearby cities.
              </p>
            </div>
            <Link href="/portfolio" className="group inline-flex items-center gap-1.5 font-display text-sm font-semibold text-signal-600 transition-colors hover:text-ink">
              See all our work
              <span className="transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <PortfolioGallery items={HOME_GALLERY_CURATED} masonry featured={2} phoneLimit={4} />
          {/* Phones show six photos, then this button. Larger screens show the full
              wall. The wrapper does the hiding: .btn sets its own display. */}
          <div className="mt-4 sm:hidden">
            <Link href="/portfolio" className="btn btn-dark w-full justify-center">See All {PORTFOLIO.length} Signs</Link>
          </div>
        </div>
      </section>

      {/* Who you'll talk to + why in-house matters. One section instead of two
          that made the same claim (design critique 2026-10-08). Copy verbatim. */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:py-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-cloud lg:sticky lg:top-32">
            <Image src={team.photo} alt="Illuminated channel letters we built and installed for JYS in Houston" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-ink sm:text-5xl">A real sign maker picks up</h2>
            <p className="mt-4 text-lg leading-relaxed text-steel">
              {/* No name here (owner request 2026-11-25): "just say the owner answers". */}
              {`Most days that's our ${team.title.toLowerCase()}, who ${team.note}.`}{" "}
              No phone tree, no overseas script, no “let me transfer you.” You tell us what you've got, and we
              tell you straight: what'll work, what it'll run, and how fast we can get it up.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-steel">
              We're a Houston shop. The same people who quote your job design it, build it, and climb the
              ladder on install day. That's on purpose.
            </p>

            <h3 className="mt-10 text-2xl font-bold leading-tight text-ink sm:text-3xl">Most “sign companies” send the work out. We don't.</h3>
            <p className="mt-3 text-lg leading-relaxed text-steel">A lot of shops are really just middlemen. They take your logo, email it to a wholesale factory a few states away, and show up weeks later to bolt on whatever comes off the truck.</p>
            <p className="mt-3 text-lg leading-relaxed text-steel">We're an actual shop. The cutting, welding, wiring, painting, and printing all happen here in Houston, done by the same people who answer your call and climb the ladder on install day. If something's off, there's nobody to point at but us. That's the point.</p>
            <TrustFacts className="mt-7" />
            <div className="mt-8 flex flex-wrap gap-3">
              <PhoneLink className="btn btn-primary" label={`Call ${BUSINESS.phone}`} />
            </div>
          </div>
        </div>
      </section>

      {/* What you get — photo-led, not a text grid: real installed work on the
          left, a tight numbered rail on the right. */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="relative">
            <div className="img-outline relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/portfolio/copper.jpg"
                alt="Illuminated channel letter sign we built and installed for a Houston coffee bar, lit at dusk"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="img-outline absolute -bottom-8 -right-4 hidden w-[46%] overflow-hidden rounded-sm border-4 border-white shadow-lg sm:block lg:-right-10">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/portfolio/clearlake.jpg"
                  alt="Monument sign we built for a Houston medical plaza, illuminated at night"
                  fill
                  sizes="30vw"
                  className="object-cover"
                />
              </div>
            </div>
            <span className="absolute left-4 top-4 bg-ink/85 px-3 py-1.5 text-sm font-semibold text-white">
              Built + installed by our crew
            </span>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-ink">What's included</h2>
            <p className="mt-2 max-w-xl text-steel">Every project includes the whole thing, start to finish.</p>
            <ol className="mt-8">
              {WHAT_YOU_GET.map((item) => (
                <li key={item.t} className="py-3.5 first:pt-0 last:pb-0">
                  <div>
                    <h3 className="font-semibold text-ink">{item.t}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-steel">{item.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* What a sign costs: copy beside a real monument install, so the money
          section has a photo and not just two columns of text. */}
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24">
          <div>
            <h2 className="text-4xl font-bold sm:text-6xl">What does a custom sign cost?</h2>
            {/* Published ranges as display numerals (critique 2026-10-08, owner
                10/15). Every figure comes from data/pricing.js; no new numbers. */}
            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                { label: "Channel letters", value: formatRange(PRICING.find((r) => r.serviceSlug === "channel-letters")) },
                { label: "Most lit storefront sets", value: "$4,000 – $12,000" },
                { label: "Monument signs", value: formatRange(PRICING.find((r) => r.serviceSlug === "monument-signs")) },
              ].map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-3xl font-bold leading-none text-white sm:text-4xl">{s.value}</dd>
                  <dt className="mt-2 text-sm text-white/80">{s.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/80">
              <p>
                Installed, with permits and installation included. Every range is published on our{" "}
                <Link href="/pricing" className="font-semibold text-white underline underline-offset-2 hover:text-signal">
                  pricing page
                </Link>
                . What moves your project inside the range:
              </p>
              <ul className="space-y-2">
                {[
                  "How big it is and how many letters",
                  "Lit or not, and how it's lit (front-lit, halo, etc.)",
                  "How it mounts to your building",
                  "Whether it needs a permit or engineering",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <span className="mt-2 h-2 w-2 flex-shrink-0 bg-white/60" aria-hidden="true" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <p>Here's how we do it: send a photo of your storefront and a rough size. We pull up your address, factor in permitting and installation, and email you an <span className="text-white">itemized quote, usually within one business day.</span> No “come in for a consultation,” no runaround.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary">Get My Free Quote</Link>
              <PhoneLink className="btn btn-outline-light" label={`Call ${BUSINESS.phone}`} />
            </div>
          </div>
          <figure className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/portfolio/kirkwood.jpg"
                alt="Brick monument sign with tenant directory we built for Kirkwood Tech Center in Stafford, TX"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-semibold text-white/60">
              Monument sign, Kirkwood Tech Center · built and installed by our crew
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Process: a vertical timeline beside a night install, instead of four
          equal numbered columns. The 6-week figure is owner-verified (brand kit). */}
      <section className="bg-cloud">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:gap-16 lg:py-20">
          <div>
            <h2 className="text-4xl font-bold text-ink sm:text-5xl">How a sign gets made</h2>
            <p className="mt-2 max-w-xl text-steel">
              No mystery, no runaround. Here&apos;s the whole thing. For who handles each stage, see{" "}
              <Link href="/sign-process" className={inlineLink}>how a sign project works</Link>.
            </p>
            <ol className="mt-10 border-l-2 border-ink/15">
              {STEPS.map((s) => (
                <li key={s.title} className="relative pb-9 pl-8 last:pb-0">
                  <span className="absolute -left-[9px] top-1 h-4 w-4 bg-ink" aria-hidden="true" />
                  <h3 className="text-2xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-steel">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure className="lg:sticky lg:top-32 lg:self-start">
            <div className="img-outline relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/portfolio/extra/froosta-at-night.jpg"
                alt="Lit pylon sign at night with the Froosta panel we built and installed in Houston"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline gap-3">
              <span className="whitespace-nowrap font-display text-4xl font-bold text-ink">4 to 5 weeks</span>
              <span className="text-sm text-steel">from permit approval to install, for channel letters and storefront signs</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Repair: the one contextual link the repair page was missing. It did not
          rank for "sign repair houston"; the homepage did (organic plan 2026-11-23). */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-ink">Already have a sign that's dark or damaged?</h2>
            <p className="mt-2 leading-relaxed text-steel">
              You may not need a new one. We fix dead letters and failed lighting, reface faded
              cabinets, and retrofit older signs to LED, including signs other companies built. See
              how{" "}
              <Link href="/services/sign-repair" className={inlineLink}>sign repair in Houston</Link>{" "}
              works.
            </p>
          </div>
          <Link href="/services/sign-repair" className="btn btn-outline-dark flex-shrink-0">Fix My Sign</Link>
        </div>
      </section>

      {/* Service areas */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-bold text-ink">We cover Houston &amp; the suburbs</h2>
        <p className="mt-2 text-steel">Based in Houston, on the road across the metro most days.</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {markets.map((m) => (
            <Link key={m.slug} href={`/locations/${m.slug}`} className="rounded-sm bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-cloud">
              {m.city}
            </Link>
          ))}
          <Link href="/locations" className="rounded-sm bg-ink px-4 py-2 text-sm font-semibold text-white">All areas →</Link>
        </div>
      </section>

      {/* Reviews: one lead quote + two supporting. All six stay in the JSON-LD
          on /about; the homepage shows three. */}
      <Testimonials limit={3} />

      {/* FAQ: all 24 answer-first questions stay in the DOM and schema for AI
          search (owner 2026-10-07); eight show by default, the rest fold. */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="mb-8 text-4xl font-bold text-ink">Questions we get a lot</h2>
          <Faq items={HOME_FAQS} heading={null} initialVisible={8} />
        </div>
      </section>

      {/* Final CTA over a real install, not a flat brand-blue band. */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src={CLOSING_IMG}
          alt="Illuminated channel letters we built and installed for Emporium Games in New Caney, TX, lit at dusk"
          fill
          sizes="100vw"
          className="absolute inset-0 -z-10 object-cover object-[center_52%]"
        />
        <div className="absolute inset-0 -z-10 bg-ink/70" />
        <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:py-36">
          <h2 className="text-4xl font-bold sm:text-6xl">Got a wall that needs a sign?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            Send a photo and a rough size. You'll have a real quote in your inbox within one business
            day. An actual number, not a runaround.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/quote" className="btn btn-primary btn-lg">Get My Free Quote</Link>
            <PhoneLink className="btn btn-outline-light btn-lg" label={`Call ${BUSINESS.phone}`} />
          </div>
          <p className="mt-6 text-sm font-semibold text-white/80">
            We only take a handful of new installs a week. Get your spot.
          </p>
        </div>
      </section>
    </main>
  );
}
