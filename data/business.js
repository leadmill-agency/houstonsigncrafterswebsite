// Single source of truth for Houston Sign Crafters business info (NAP, brand,
// hours, service areas). Imported everywhere so the name/phone/address format
// is byte-identical across the whole site (playbook Part 2.2 — NAP consistency).
//
// NAP + geo + sameAs pulled from the live houstonsigncrafters.com JSON-LD
// (2026-06-18). Re-verify each sameAs URL is live before relying on it
// (playbook Field Note #5).

export const BUSINESS = {
  name: "Houston Sign Crafters",
  legalName: "Houston Sign Crafters",
  tagline: "Custom signs designed, built, and installed in Houston.",
  // Canonical site origin. Pick www or non-www and keep it consistent
  // everywhere (canonical, OG, sitemap). Using non-www here.
  url: "https://houstonsigncrafters.com",

  phone: "(832) 974-2546",
  phoneHref: "tel:+18329742546",
  smsHref: "sms:+18329742546",

  // Google Calendar appointment-scheduling link (owner's NEW schedule,
  // 2026-08-31, with business-name + sign-type questions; replaced the
  // original 2026-08-27 schedule). Always link via /book (tracked, branded).
  bookingUrl: "https://calendar.app.google/y4xTtfje3f1txSod6",
  // Same schedule as an inline iframe embed (Google's ?gv=true embed mode).
  // Must use the /calendar/appointments/... path: that variant ships without
  // X-Frame-Options; the short link's /appointments/... page blocks framing.
  bookingEmbedUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ35QcviANOLdmMYsPupH_kvAiXvgzULbWL3N5aBEHy5ZL8qW2VcrGcJTTCKlkYb3kA4WxKT5s-v?gv=true",

  // Lead notifications land here; auto-responders send from RESEND_FROM_EMAIL.
  // sales@ is the address used on the company's own catalogue/collateral.
  email: "sales@houstonsigncrafters.com",

  address: {
    streetAddress: "1359 E 40th St",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77022",
    addressCountry: "US",
  },
  geo: { latitude: 29.8035, longitude: -95.3505 },

  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
  ],
  hoursLabel: "Mon–Fri, 8am–5pm",

  priceRange: "$$",

  // Review rating shown in the trust bar and the LocalBusiness schema.
  // Owner, 2026-11-30: "update our google reviews on our website to be 34".
  // Source is the live Google listing, read that day: 5.0 from 34 reviews.
  // The old "4.8 from 428+ (Google & Trustpilot)" figure could not be verified
  // and three separate checks flagged it. Update these numbers when the Google
  // count moves; never round up or add other platforms.
  // `asOf` is the last day the count was read from the live Google listing. The
  // weekly AI search run re-reads it every Tuesday and updates these numbers
  // (runbook step 8), so the "as of <month>" printed on the site never goes stale.
  reviews: { rating: 5.0, count: "34", countNumeric: 34, source: "Google", asOf: "2026-12-15" },

  // Verifiable differentiators for the trust bar (no unverified claims).
  trustPoints: [
    "5-year warranty",
    "UL-certified",
    "Built in Houston",
    "Free design mockup in 1 business day",
  ],

  // "Who you'll talk to" — the single biggest anti-AI / trust signal.
  // Owners confirmed by Rameel 2026-08-23. TODO: real HEADSHOT(s) →
  // public/team/, then update `photo`.
  // 2026-11-25 (owner): do not print his name in this block. "Just say the
  // owner answers." `name` stays null so no template can bring it back. The
  // "Reviewed by" line uses REVIEWER below, which is a separate decision.
  team: {
    name: null,
    title: "Owner",
    photo: "/portfolio/jys.jpg", // interim: real HSC truck on a job site
    note: "answers most of the calls himself",
  },
  owners: ["Rameel Sheikh", "Kashir Sheikh"],

  // Optional headline stat. TODO: set a REAL number (e.g. 300) to show
  // "300+ Houston businesses served"; leave null to hide it. Don't invent one.
  stats: {
    businessesServed: null,
  },

  // Promo badge (home + service pages + LPs). Owner paused the discount
  // 2026-08-25. To re-enable, restore:
  //   offer: { label: "$400 off a lighted storefront sign",
  //            detail: "mention this offer when you request your quote", href: "/quote" }
  offer: null,

  // Real directory profiles from the live site. Keep the strongest 8–12, all
  // verified (playbook Field Note #7). Re-confirm each resolves before launch.
  sameAs: [
    // Google Business Profile (active listing, verified 2026-08-23)
    "https://maps.google.com/?cid=1476397789521901122",
    // Yelp: claimed, and name, address, phone, site and hours matched on the
    // weekly listing checks of 2026-12-08 and 2026-12-15. ChatGPT's local cards
    // are built from Yelp, so this is the most useful profile link after Google.
    "https://www.yelp.com/biz/houston-sign-crafters-houston",
    // BBB: the owner created this profile (confirmed 2026-12-15). BBB's own
    // search lists it with our name, 1359 E 40th St, 77022 and (832) 974-2546.
    "https://www.bbb.org/us/tx/houston/profile/signage-store/houston-sign-crafters-0915-90080126",
    // LinkedIn company page: the owner confirmed its details are correct (2026-12-15).
    "https://www.linkedin.com/company/houstonsigncrafters",
    "https://www.facebook.com/profile.php?id=61579345208574",
    "https://www.brownbook.net/business/54528056/houston-sign-crafters",
    "https://citysquares.com/b/houston-sign-crafters-26818597",
    "https://www.provenexpert.com/en-us/houston-sign-crafters/",
    "https://www.tupalo.co/houston-texas/houston-sign-crafters",
    "https://www.hotfrog.com/company/6850c8936f22b876b5c1bdc33cbc4d22/houston-sign-crafters/houston/design-printing",
    "https://www.chamberofcommerce.com/business-directory/texas/houston/sign-shop/2034045939-houston-sign-crafters-sign-company-business-sign-channel-letters-storefront-sign",
    "https://issuu.com/houstonsigncrafters/docs/houston_sign_crafters",
  ],
};

// Metros + suburbs we serve (Houston, San Antonio, Austin). Used for areaServed schema and as the
// seed list for location pages.
export const SERVICE_AREAS = [
  "Houston, TX",
  "Katy, TX",
  "Sugar Land, TX",
  "The Woodlands, TX",
  "Cypress, TX",
  "Pearland, TX",
  "Spring, TX",
  "Pasadena, TX",
  // San Antonio + Austin metros (local staff in both, Rameel 2026-09-25)
  "San Antonio, TX",
  "New Braunfels, TX",
  "Schertz, TX",
  "Boerne, TX",
  "Austin, TX",
  "Round Rock, TX",
  "Georgetown, TX",
  "Pflugerville, TX",
];

// Credentials (owner-confirmed 2026-11-30, licence checked against the state
// the same day). These are the hard, checkable facts buyers and AI assistants
// look for; ChatGPT was repeating a competitor's version of them and had none
// of ours to repeat.
//   - Licence: TDLR public search shows IMEX ENTERPRISES LLC at our address,
//     Electrical Sign Contractor #19244, status Active, first issued
//     2025-03-31, expires 2027-03-31. Re-check before that date.
//   - Owner said on 2026-11-30 to print the licence number and the legal name.
//   - Family-owned, bonded and insured, owns its lifts and cranes: owner, in
//     writing, same day.
// The company started in 2025. That is not printed as a selling point.
export const CREDENTIALS = {
  license: {
    name: "Texas Electrical Sign Contractor",
    authority: "Texas Department of Licensing and Regulation",
    authorityShort: "TDLR",
    number: "19244",
    legalEntity: "IMEX Enterprises LLC",
    lookupUrl: "https://www.tdlr.texas.gov/LicenseSearch/",
    verified: "2026-11-30",
    expires: "2027-03-31",
  },
  // Short labels for trust rows. Order = what a commercial buyer checks first.
  points: [
    "Texas electrical sign contractor, TDLR license #19244",
    "Bonded and insured",
    "Family-owned in Houston",
    "Storefront signs installed 4 to 5 weeks after permit approval",
    "We own our lifts and cranes",
    "UL-certified fabrication",
    "Our own install crew",
    "5-year warranty",
  ],
  // One sentence for page intros and llms.txt.
  sentence:
    "Houston Sign Crafters is a family-owned Houston sign company, operated by IMEX Enterprises LLC. We hold Texas Electrical Sign Contractor license #19244 from the Texas Department of Licensing and Regulation, with a Master Electrician on staff, and we are bonded and insured. We own our lifts and cranes, and our own crew installs every sign.",
  // Footer line, on every page.
  footer:
    "Texas Electrical Sign Contractor license #19244 (TDLR). Bonded and insured. Houston Sign Crafters is operated by IMEX Enterprises LLC.",
};

// Turnaround (owner, in writing, 2026-11-30: "we install in 4 to 5 weeks after
// permit approved"). The clock starts when the permit is approved, not at the
// deposit. With the permit wait in front of it, this lines up with the 6 to 8
// weeks from approved design that data/pricing.js gives for channel letters.
// Same day, asked whether it covers monuments: "monuments take longer". So the
// claim is for channel letters and storefront signs only; never state it for
// monument, pole or pylon signs.
// The owner also calls this the fastest turnaround in Houston. That comparison
// is NOT published: no competitor publishes a number to compare against.
// One statement, used everywhere (2026-12-15: an outside audit read "4 to 5
// weeks", "~6 weeks" and "6 to 8 weeks" on different pages as a conflict). They
// are the same timeline measured from different points, so every page now says
// which point it is measuring from.
export const TURNAROUND = {
  afterPermit: "4 to 5 weeks",
  overall: "6 to 8 weeks",
  sentence: "We install channel letter and storefront signs 4 to 5 weeks after the permit is approved. Counting the permit wait, that is typically 6 to 8 weeks from approved design. Monument signs take longer, 10 to 12 weeks.",
};

// "December 2026", from BUSINESS.reviews.asOf. Use it wherever the review count
// is printed with a date, so the month is never typed by hand.
export function reviewsAsOf() {
  const [y, m] = BUSINESS.reviews.asOf.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${y}`;
}

export default BUSINESS;

// Named reviewer for every money page and article (AI-search playbook Section 2:
// a real person with a real title, shown on the page and in Person schema).
// Name and title as Rameel asked them to print (2026-10-22). Also used as the
// LocalBusiness `founder`. Keep it to one person; change it here only.
export const REVIEWER = {
  name: "Rameel Sheikh",
  jobTitle: "Owner",
  url: "https://houstonsigncrafters.com/about",
  id: "https://houstonsigncrafters.com/#rameel-sheikh",
};
