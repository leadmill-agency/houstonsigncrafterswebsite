// Audience (buyer-type) pages — /general-contractors, /property-managers,
// /franchise-signage. The B2B buyers who ask "sign contractor for a retail
// buildout in Houston" rather than "sign shop near me". Every claim here is
// verified elsewhere on the site (business.js / pricing.js / sign-permits) —
// Credentials are owner-confirmed as of 2026-11-30: licensed Texas electrical
// sign contractor (checked with TDLR), bonded and insured, owns its lifts and
// cranes. See CREDENTIALS in data/business.js. No other certifications.

const AUDIENCES = {
  "general-contractors": {
    slug: "general-contractors",
    name: "General Contractors",
    metaTitle: "Sign Company for General Contractors in Houston",
    metaDescription:
      "Sign company for general contractors in Houston: permit-ready drawings, in-house fabrication and install, one point of contact. Quotes in one business day.",
    eyebrow: "For general contractors",
    h1: "The sign sub that doesn't blow your schedule",
    intro:
      "You've got a CO date and a punch list. The sign can't be the thing holding the ribbon-cutting. We run signage like a trade: permit-ready drawings, real lead times, and our own crew on the install.",
    answer:
      "Houston Sign Crafters works as a signage subcontractor for general contractors across the Houston metro: we produce permit-ready sign drawings, handle the sign permit with the correct jurisdiction (City of Houston, the suburbs, or unincorporated Harris County), fabricate in our own Houston shop, and install with our own crew, with an itemized written quote within one business day of getting plans or a site photo.",
    pains: [
      {
        h: "Permits stall closeouts",
        p: "Sign permits run through a different office in every jurisdiction, and a wrong submission can push your CO. We prepare permit-ready drawings and submit to the right authority ourselves. We published the whole map: see sign permits by jurisdiction.",
        link: { href: "/sign-permits", label: "Sign permits by jurisdiction" },
      },
      {
        h: "Bids you can actually level",
        p: "Our quotes are itemized (design, permit, fabrication, install), and our typical installed ranges are published, so you can sanity-check numbers before you even call. Quote back within one business day.",
        link: { href: "/pricing", label: "Published price ranges" },
      },
      {
        h: "One sub, no handoffs",
        p: "Design, fabrication, permitting, and installation are all our own people. One contact from submittal to final walk. No broker in the middle, no third-party installer showing up unbriefed.",
      },
      {
        h: "Timelines you can put in the schedule",
        p: "Channel letters typically run 6–8 weeks and monuments 10–12 weeks once design and permit are approved, real numbers we publish and plan around, not best-case guesses.",
        link: { href: "/pricing", label: "Typical timelines" },
      },
    ],
    faqs: [
      {
        q: "Can you work from our architectural plans?",
        a: "Yes. Send plans or elevation drawings and we'll produce sign shop drawings suitable for permit submission and landlord review, then quote the full scope itemized within one business day.",
      },
      {
        q: "Who pulls the sign permit?",
        a: "We do, with the correct authority for the address: City of Houston Sign Administration, the suburb's permit office, or Harris County for unincorporated areas. Most jurisdictions require a licensed sign contractor to pull the permit, which is part of what you're hiring us for.",
      },
      {
        q: "Can you hit a hard opening date?",
        a: "Give us the date up front and we'll work the schedule backwards from it, permit review windows included. Typical production runs are published on our pricing page; rush options depend on scope, so flag the date in your first message.",
      },
      {
        q: "What stands behind the install?",
        a: "Our signs carry a 5-year warranty and illuminated work is UL-certified. If something fails, you call the crew that built it, not a subcontractor chain.",
      },
    ],
    portfolioIds: ["slick-city-action-park", "kirkwood-tech-center", "at-home-shopping-center"],
  },

  "property-managers": {
    slug: "property-managers",
    name: "Property Managers",
    metaTitle: "Sign Company for Property Managers in Houston",
    metaDescription:
      "Sign company for property managers in Houston: tenant panels, monument refacing, code-compliant signage, one accountable vendor. Quotes in 1 business day.",
    eyebrow: "For property managers",
    h1: "One sign vendor for every property on your list",
    intro:
      "Tenant turns, faded monuments, a sign the city flagged. Signage is a rolling to-do list across every property you run. We're the one call that handles all of it, correctly permitted, on every site.",
    answer:
      "Houston Sign Crafters supports property managers across the Houston metro with tenant panel changes, monument sign refacing and rebuilds, code-compliant new signage, and repairs, handled by one in-house team that manages the permit with the correct jurisdiction for each property and answers with an itemized written quote within one business day.",
    pains: [
      {
        h: "Tenant turns, without the runaround",
        p: "New tenant panels and reface jobs quoted fast so the space isn't sitting unbranded. Send the property address and existing sign photos. Itemized quote in one business day.",
      },
      {
        h: "Reface or rebuild? An honest answer",
        p: "A tired monument doesn't always need to be demolished. We'll tell you when a reface saves the budget and when the structure genuinely needs replacing, with numbers for both.",
        link: { href: "/services/monument-signs", label: "Monument signs & refacing" },
      },
      {
        h: "Compliance across jurisdictions",
        p: "Properties in Houston, Sugar Land, Pearland, and unincorporated Harris County answer to different sign codes and offices. We permit each site with its correct authority. The map is published on our site.",
        link: { href: "/sign-permits", label: "Sign permits by jurisdiction" },
      },
      {
        h: "Fewer callbacks, documented work",
        p: "5-year warranty on our signs and UL-certified illumination. When something's under warranty, the crew that built it services it. One accountable vendor, not a phone tree.",
      },
    ],
    faqs: [
      {
        q: "Do you handle multi-tenant monument panel changes?",
        a: "Yes. Panel swaps, refaces, and full rebuilds on multi-tenant monuments are core work for us. Send the property address and a photo of the existing sign for a quote within one business day.",
      },
      {
        q: "Can you service properties across different cities?",
        a: "Yes. We serve the Houston metro including Katy, Sugar Land, The Woodlands, Cypress, Pearland, Spring, and Pasadena, and we handle each property's permit with its own jurisdiction's process.",
      },
      {
        q: "A tenant's sign was flagged by the city. Can you fix it?",
        a: "That's a common call. We'll assess what the code issue is, prepare compliant drawings, re-permit with the correct office, and bring the sign up to spec.",
      },
      {
        q: "Do you offer recurring maintenance?",
        a: "We repair and service signs we build under the 5-year warranty, and we quote repair or maintenance work on existing signage per property. Ask about setting up a standing arrangement across your portfolio.",
      },
    ],
    portfolioIds: ["kirkwood-tech-center", "at-home-shopping-center", "clear-lake-medical-plaza"],
  },

  "franchise-signage": {
    slug: "franchise-signage",
    name: "Franchise & Multi-Location",
    metaTitle: "Franchise Sign Company in Houston",
    metaDescription:
      "Franchise sign company in Houston: brand-standard, spec-accurate fabrication with landlord and city approvals handled. Quotes in one business day.",
    eyebrow: "For franchises & multi-location brands",
    h1: "Your brand standards, built to spec in Houston",
    intro:
      "Corporate has a sign spec. Your landlord has criteria. The city has a code. Opening day doesn't care about any of it. We build franchise signage that satisfies all three. We've done it for national concepts opening Houston locations.",
    answer:
      "Houston Sign Crafters fabricates and installs brand-standard signage for franchise and multi-location businesses opening in the Houston metro, working from your franchisor's sign criteria, clearing the landlord's requirements and the local jurisdiction's permit, and delivering an itemized written quote within one business day. Franchise concepts we've built for include Nautical Bowls and Slick City Action Park locations.",
    pains: [
      {
        h: "Spec-accurate, not spec-adjacent",
        p: "Franchise sign packages come with exact letterforms, colors, and lighting specs. We fabricate to the drawing in our own Houston shop, so what corporate approved is what goes on the wall.",
      },
      {
        h: "Three approvals, one handler",
        p: "Franchisor sign criteria, landlord criteria, and city code all have to line up before fabrication. We run all three approvals in the right order so you don't pay for a sign twice.",
        link: { href: "/sign-permits", label: "How local permitting works" },
      },
      {
        h: "Opening-date driven",
        p: "We schedule backwards from your opening. Typical channel letter production is 6–8 weeks after approvals. Flag your date in the first call and we'll tell you honestly whether it's makeable.",
        link: { href: "/pricing", label: "Typical timelines & ranges" },
      },
      {
        h: "Proof from real franchise builds",
        p: "We've fabricated and installed for franchise locations including Nautical Bowls and Slick City Action Park: brand-spec work, permitted and installed by our own crew.",
        link: { href: "/portfolio", label: "See the work" },
      },
    ],
    faqs: [
      {
        q: "Can you work directly from our franchisor's sign criteria package?",
        a: "Yes. Send the brand's sign criteria and we'll produce site-specific drawings for corporate, landlord, and permit approval, then fabricate to the approved spec.",
      },
      {
        q: "Do you coordinate with corporate or the franchisor's vendor list?",
        a: "We're happy to work within a franchisor's approval process: submittals, spec sheets, and photos of completed work for brand sign-off.",
      },
      {
        q: "Can you handle multiple Houston-area locations?",
        a: "Yes. One team across the metro means consistent fabrication and one point of contact as you roll out locations in Houston, Katy, Sugar Land, and beyond.",
      },
      {
        q: "What does a typical franchise storefront sign cost?",
        a: "Illuminated channel letter sets typically run $3,000 to $15,000+ installed depending on size and lighting, with most single storefronts landing between $4,000 and $12,000. See our published pricing page. Every quote is itemized and free within one business day.",
      },
    ],
    portfolioIds: ["nautical-bowls", "slick-city-action-park", "emporium-games"],
  },

  // Added 2026-11-30: buyer questions ChatGPT answers without us (see
  // _project/CHATGPT-RANKING-VS-4D-2026-11-30.md). Facts only.
  "retail-and-office-signs": {
    "slug": "retail-and-office-signs",
    "name": "Retail and Office Buildings",
    "metaTitle": "Retail and Office Building Signs in Houston",
    "metaDescription": "Signs for retail stores and office buildings in Houston: storefront letters, monument and lobby signs. Licensed, bonded and insured. Free site survey.",
    "h1": "Signs for retail stores and office buildings in Houston",
    "intro": "Storefront letters, the sign at the street, and the lobby sign inside. One licensed Houston company designs, permits, builds, and installs all of it.",
    "answer": "Houston Sign Crafters designs, builds, permits, and installs signs for retail stores and office buildings across the Houston area. That covers lit channel letters and cabinet signs on the building, monument signs at the entrance, and lobby and suite signs inside. We are a licensed Texas electrical sign contractor, bonded and insured, and we own our lifts and cranes. Every sign is built in our Houston shop, installed by our own crew, and covered by a 5-year warranty.",
    "pains": [
      {
        "h": "Your landlord's sign rules come first",
        "p": "Most retail centers and office buildings set the letter style, color, size, and mounting in their sign criteria. We read the criteria before we design, and we help with landlord approvals. A sign can pass the city and still be rejected by the property, so we check the lease rules first.",
        "link": {
          "href": "/sign-process",
          "label": "How a sign project works"
        }
      },
      {
        "h": "One company for the whole building",
        "p": "A building usually needs more than one sign: the name at the street, the letters on the wall, the lobby sign, and suite signs. We design them together so the colors, type, and finishes match, and you deal with one team and one schedule.",
        "link": {
          "href": "/services/interior-signs",
          "label": "Lobby and interior signs"
        }
      },
      {
        "h": "Prices you can check before you call",
        "p": "We publish our ranges. Front-lit channel letters run $3,000 to $15,000 and up, installed. Most single lit storefronts land between $4,000 and $12,000. The price includes fabrication, the permit, and installation.",
        "link": {
          "href": "/pricing",
          "label": "Published price ranges"
        }
      },
      {
        "h": "A timeline you can plan an opening around",
        "p": "We install channel letters and storefront signs 4 to 5 weeks after the permit is approved. With the permit wait, a channel letter project typically takes 6 to 8 weeks, and the size of the sign does not change that. Tell us your opening date in the first call and we will work the permit and build dates back from it."
      },
      {
        "h": "Licensed, bonded and insured",
        "p": "Lit signs are electrical work, and Texas licenses the companies that do it. We hold a Texas electrical sign contractor license with a Master Electrician on staff. Property managers and general contractors can ask us for proof of insurance before we start."
      },
      {
        "h": "Our own crew and equipment",
        "p": "The people who build your sign install it. We own our lifts and cranes, so the install date does not depend on a rental or a subcontractor."
      }
    ],
    "workHeading": "Retail and office signs we built",
    "portfolioIds": [
      "ss-perfumes",
      "parkerjoe",
      "jbd-jewelry",
      "kirkwood-tech-center",
      "atrium-properties",
      "ad-wright-law-firm"
    ],
    "facts": {
      "heading": "What retail and office signs cost and how long they take",
      "rows": [
        [
          "Non-lit dimensional letters",
          "$2,000 to $8,000 and up, installed."
        ],
        [
          "Front-lit channel letters",
          "$3,000 to $15,000 and up, installed. Most single storefronts land between $4,000 and $12,000."
        ],
        [
          "Monument sign at the entrance",
          "$6,000 to $50,000 and up, installed. Typical timeline 10 to 12 weeks."
        ],
        [
          "Lobby and interior signs",
          "$200 to $10,000 and up. Installation usually takes about one day."
        ],
        [
          "Channel letter timeline",
          "We install 4 to 5 weeks after the permit is approved, which is 6 to 8 weeks from approved design. The size of the sign does not change it."
        ]
      ],
      "link": {
        "href": "/pricing",
        "label": "See every published range on our pricing page"
      }
    },
    "faqs": [
      {
        "q": "What signs does a retail store usually need?",
        "a": "Most stores need a lit sign on the building, usually channel letters. Many add window graphics for hours and services. If the building sits back from the road, a panel on the center's pylon sign or a monument at the driveway helps drivers find you."
      },
      {
        "q": "What signs does an office building usually need?",
        "a": "A building name or tenant directory at the street, building letters where the lease allows them, a lobby sign behind the front desk, and suite and room signs inside. We design them as one package so they match."
      },
      {
        "q": "Can you help with my landlord's sign approval?",
        "a": "Yes. We help with landlord approvals. We read the property's sign criteria, design inside its limits, and prepare the drawing the landlord or property manager needs to sign off."
      },
      {
        "q": "Do you pull the sign permit?",
        "a": "Yes. We prepare the permit drawings and submit them to the office that covers your address: the City of Houston, the suburb's permit office, or Harris County in unincorporated areas."
      },
      {
        "q": "Are you licensed and insured?",
        "a": "Yes. We are a licensed Texas electrical sign contractor with a Master Electrician on staff, and we are bonded and insured."
      },
      {
        "q": "How does a project start?",
        "a": "Send a photo of the building and your logo. We call you to confirm the project is a fit, then come out for a free site survey. After the survey you get a design mockup with an itemized estimate."
      }
    ]
  },

  // Added 2026-11-30: buyer questions ChatGPT answers without us (see
  // _project/CHATGPT-RANKING-VS-4D-2026-11-30.md). Facts only.
  "shopping-center-signs": {
    "slug": "shopping-center-signs",
    "name": "Shopping Centers and Multi-Tenant Properties",
    "metaTitle": "Shopping Center and Multi-Tenant Signs in Houston",
    "metaDescription": "Shopping center signs in Houston: pylon and monument signs, tenant panels, storefront letters, and repairs. Licensed, bonded and insured, with our own cranes.",
    "h1": "Shopping center and multi-tenant signs in Houston",
    "intro": "The pylon at the road, the panels on it, the letters over each door, and the repairs when one goes dark. One licensed company for the whole center.",
    "answer": "Houston Sign Crafters builds and maintains signs for shopping centers and multi-tenant properties in the Houston area. We build pylon and monument signs, replace tenant panels when a tenant changes, make the storefront letters over each unit, and repair signs that have gone dark. We are a licensed Texas electrical sign contractor, bonded and insured, and we own our lifts and cranes. Our own crew does the installation, and new signs carry a 5-year warranty.",
    "pains": [
      {
        "h": "A new tenant needs a panel",
        "p": "When a tenant moves in, the panel on the center's pylon or monument has to change. We make the new face to fit the existing cabinet and install it. We built panels for Flying Biscuit Cafe in Magnolia and Mash Dogs & Burgers in Houston."
      },
      {
        "h": "The sign at the road",
        "p": "A multi-tenant pylon or monument is what pulls drivers into the center. Tall signs need engineering, and each city has its own rules. We prepare the drawings and submit them to the right office.",
        "link": {
          "href": "/services/pole-signs",
          "label": "Pole and pylon signs"
        }
      },
      {
        "h": "Letters over every door",
        "p": "Most centers set the letter style, color, and mounting for tenants in their sign criteria. We design each tenant's letters inside those rules, so the center stays consistent.",
        "link": {
          "href": "/services/channel-letters",
          "label": "Channel letter signs"
        }
      },
      {
        "h": "A sign that has gone dark",
        "p": "A dark tenant sign makes the whole center look closed. We diagnose the problem on site and give an itemized quote for the fix. We work on signs other companies built.",
        "link": {
          "href": "/services/sign-repair",
          "label": "Sign repair"
        }
      },
      {
        "h": "Tall signs need the right equipment",
        "p": "We own our lifts and cranes, and our own crew runs them. A panel change or a repair at height does not wait on a rental."
      },
      {
        "h": "A vendor your insurer will accept",
        "p": "We are a licensed Texas electrical sign contractor, bonded and insured. Ask us for proof of insurance before work starts."
      }
    ],
    "workHeading": "Shopping center signs we built",
    "portfolioIds": [
      "at-home-shopping-center",
      "turnberry-corner",
      "flying-biscuit-cafe",
      "mash-dogs-burgers",
      "luxe-lash-studio",
      "soi-brow-threading-salon"
    ],
    "facts": {
      "heading": "What the rules say about tall signs, by city",
      "rows": [
        [
          "City of Houston",
          "Most sign permits go only to licensed sign contractors. The city's stated processing time is 4 to 11 business days."
        ],
        [
          "Spring and Cypress",
          "Harris County issues the permit in unincorporated areas. Ground signs 30 feet or taller need engineer-sealed foundation drawings and a hole inspection."
        ],
        [
          "Pasadena",
          "Pylon and monument signs need a scaled site plan, structural and electrical designs, an elevation drawing, and landscaping. The foundation is inspected before concrete is poured."
        ],
        [
          "Pearland",
          "The design of every permanent sign must be certified by a professional engineer."
        ],
        [
          "Sugar Land",
          "Electronic signs and revolving or moving signs are prohibited. Monument sizes are capped by district."
        ]
      ],
      "link": {
        "href": "/sign-permits",
        "label": "Sources and links are on our sign permits page"
      }
    },
    "faqs": [
      {
        "q": "Can you replace one tenant panel on an existing pylon?",
        "a": "Yes. We measure the existing cabinet, make a new face to fit, and install it. A panel change is the simplest job on a pylon."
      },
      {
        "q": "Can you build a new multi-tenant pylon or monument?",
        "a": "Yes. We design it, prepare the engineering where the height or the city requires it, pull the permit, build the cabinet in our Houston shop, and install it with our own cranes."
      },
      {
        "q": "Do you repair signs you did not build?",
        "a": "Yes. A large share of our repair work is on signs other companies installed. We diagnose on site and quote the fix."
      },
      {
        "q": "Can you write or follow tenant sign criteria?",
        "a": "We design every tenant sign inside the center's existing criteria. If you manage the property, send us the criteria and we will keep each new sign consistent with it."
      },
      {
        "q": "Are you licensed and insured?",
        "a": "Yes. We are a licensed Texas electrical sign contractor with a Master Electrician on staff, and we are bonded and insured."
      },
      {
        "q": "Do you work outside Houston?",
        "a": "Yes. We work across the Houston metro, including Katy, Sugar Land, Cypress, Spring, Pearland, Pasadena, and The Woodlands. We also have local staff in San Antonio and Austin."
      }
    ]
  },
};

export function getAllAudiences() {
  return Object.values(AUDIENCES);
}

export function getAudience(slug) {
  return AUDIENCES[slug] || null;
}

export function getAudienceSlugs() {
  return Object.keys(AUDIENCES);
}

export default AUDIENCES;
