// Service catalog — the source of data for /services and /services/[slug].
//
// HOW TO LAUNCH A NEW SERVICE PAGE: add one entry here. The [slug]/page.jsx
// template renders the full SEO page (title/meta/canonical, answer-first block,
// question-based H2 sections, FAQ + FAQPage schema, Service schema, CTAs).
// No new components required.
//
// Each section.heading should be a question (playbook Part 5.4). The answer
// block should be 75–125 words and directly answer the buyer's implied query
// (Part 5.3). FAQ q/a text must match what renders on the page word-for-word
// (the FAQPage schema is generated from these same strings — Part 1.3).
//
// Section bodies support [label](/path) markdown links (internal only), parsed
// by the template. `portfolioIds` reference REAL installs in data/portfolio.js
// (never invent projects). `testimonialIndex` points into data/testimonials.js
// (verbatim Google quotes). `process` renders the per-service timeline that
// replaced the generic WhatYouGet block on service pages. Build-process facts
// come from the fabrication reference doc; don't add claims it can't back.

const SERVICES = {
  "channel-letters": {
    slug: "channel-letters",
    name: "Channel Letter Signs",
    shortName: "Channel Letters",
    formLabel: "Storefront Sign",
    order: 1,
    icon: "bolt",
    img: "/portfolio/copper.jpg",
    portfolioIds: ["copper-espresso-bar", "slick-city-action-park", "luce-avenue-coffee"],
    testimonialIndex: 0,
    metaTitle: "Channel Letter Signs in Houston, TX",
    metaDescription:
      "Custom illuminated channel letter signs in Houston, TX. Design, fabrication, permitting, and licensed installation. Free quote within one business day.",
    h1: "Channel Letter Signs in Houston, TX",
    // Card text on /services and /portfolio; the hero line below answers the search directly.
    cardText:
      "Custom illuminated storefront lettering, designed, fabricated, permitted, and installed by one Houston team.",
    heroSubtitle:
      "Houston Sign Crafters designs, builds, and installs channel letter signs in Houston. Most lit storefront sets cost $4,000 to $12,000 installed and take 6 to 8 weeks from approved design.",
    answer:
      "Channel letters are individual 3D letters mounted on the front of a building, usually lit with LEDs. Houston Sign Crafters builds them in its own Houston shop and installs them with its own crew. Simple non-lit sets start around $2,000, most lit storefront sets cost $4,000 to $12,000, and large systems run past $20,000, installed. We install 4 to 5 weeks after the permit is approved, which is typically 6 to 8 weeks from approved design. We help with the city permit and landlord approval, and every set carries a 5-year warranty. After a free site survey, you get a design mockup and an itemized estimate within one business day.",
    // Depth blocks (2026-11-25): photos per option, published prices, specs from our
    // permit drawings, named jobs, buyer types and verified city rules. Facts only;
    // sources are the permit drawings, data/pricing.js and app/sign-permits.
    options: {
      "heading": "Four ways we build channel letters",
      "items": [
        {
          "name": "Front-lit",
          "id": "peach-cobbler-factory",
          "body": "LEDs sit inside each letter and shine through a 3/16-inch acrylic face. This is the standard storefront build, and the easiest to read from the road at night."
        },
        {
          "name": "Halo-lit",
          "id": "siam-sunrise-thai-eatery",
          "body": "A solid metal face with the LEDs aimed backward, so each letter glows against the wall. It needs a clear back and standoffs, and it looks best on a matte wall."
        },
        {
          "name": "Front-lit on a lit backplate",
          "id": "hemp-social",
          "body": "Front-lit letters mounted on a shaped aluminum backplate that carries its own LEDs. Two light sources in one sign, often in two colors."
        },
        {
          "name": "Non-lit dimensional letters",
          "id": "parkerjoe",
          "body": "Cut letters with no lighting. They cost the least and suit storefronts that are well lit or closed at night."
        }
      ]
    },
    priceTable: {
      "heading": "What channel letters cost in Houston",
      "columns": [
        "Sign type",
        "Typical installed price",
        "What it is"
      ],
      "rows": [
        [
          "Non-lit letters",
          "$2,000 – $8,000+",
          "Dimensional cut letters with no lighting."
        ],
        [
          "Front-lit channel letters",
          "$3,000 – $15,000+",
          "LEDs glow through colored acrylic faces. The Houston standard."
        ],
        [
          "Raceway-mounted sets",
          "$3,500 – $18,000+",
          "Letters on a painted aluminum box that carries the wiring. Many landlords require it."
        ],
        [
          "Halo-lit letters",
          "$4,000 – $20,000+",
          "Light glows onto the wall behind each letter. More fabrication."
        ],
        [
          "Custom logo systems",
          "$5,000 – $25,000+",
          "Letters plus a fabricated, lit logo."
        ]
      ],
      "note": "Prices include fabrication, the permit, and installation. Most single lit storefronts land between $4,000 and $12,000. We install 4 to 5 weeks after the permit is approved, so a typical project takes 6 to 8 weeks from approved design, and the size of the sign does not change that. See every range on our [pricing page](/pricing)."
    },
    specs: {
      "heading": "How our channel letters are built",
      "rows": [
        [
          "Face",
          "3/16-inch acrylic. Color comes from translucent vinyl on the face."
        ],
        [
          "Trim cap",
          "1 inch."
        ],
        [
          "Returns (the sides)",
          ".040 aluminum, 3 to 5 inches deep, painted to match your brand or your building."
        ],
        [
          "Back",
          ".050 to .063 aluminum. Halo-lit and dual-lit letters use a clear acrylic back on 1.5-inch standoffs."
        ],
        [
          "Lighting",
          "White LED modules. We pick the color temperature for each job, from warm 3000K to cool 6400K."
        ],
        [
          "Power",
          "12-volt, UL-listed Class 2 LED power supplies with a disconnect switch."
        ],
        [
          "Listing",
          "UL 48 listed and labeled for exterior use."
        ],
        [
          "Mounting",
          "Flush to the wall with at least three non-corrosive bolts per letter, or on a raceway or wireway painted to match."
        ],
        [
          "Warranty",
          "5 years on materials and workmanship, lighting included."
        ]
      ],
      "note": "These specs come from our permit drawings for recent Houston-area jobs. Your landlord's sign criteria can change the depth, the color, or the mounting."
    },
    jobs: {
      "heading": "Channel letters we built, and how",
      "items": [
        {
          "id": "copper-espresso-bar",
          "fact": "Front-and-back-lit letters, 5 inches deep, with warm 3000K LEDs and dark bronze returns."
        },
        {
          "id": "dice-fortress",
          "fact": "Letters with .040 aluminum returns painted the building color, and cool 6400K LEDs."
        },
        {
          "id": "coronation-theater",
          "fact": "Back-lit aluminum letters, 5 inches thick."
        },
        {
          "id": "hashtag-india",
          "fact": "Front-lit letters with black 4-inch returns, a 1-inch trim cap, and white LEDs."
        },
        {
          "id": "clear-lake-medical-plaza",
          "fact": "Lit letters with 4-inch black returns on an 8-inch wireway."
        },
        {
          "id": "town-square-socialhouse",
          "fact": "Face-lit letters under a lit logo box with a 3/16-inch acrylic face, plus halo-lit letters along the entry canopy."
        }
      ]
    },
    buyers: {
      "heading": "Who buys channel letters",
      "items": [
        {
          "who": "Restaurants and coffee bars",
          "body": "They are open after dark, so the sign has to read at night. Copper Espresso Bar, Jamaica Pon Di Road, and The Peach Cobbler Factory all run lit letters."
        },
        {
          "who": "Retail stores in shopping centers",
          "body": "Most centers set the letter style, color, and mounting in their sign criteria. We design inside those rules. S.S. Perfumes and Hemp Social are recent retail builds. See [retail and office building signs](/retail-and-office-signs)."
        },
        {
          "who": "Medical and dental offices",
          "body": "Patients look for the name from the parking lot. Clara Vision, New Promise Neuropathy, and Clear Lake Medical Plaza use lit letters."
        },
        {
          "who": "Gyms and studios",
          "body": "Fire Form Pilates in Manvel and Ignite Pilates in Brookshire both have building letters we made."
        },
        {
          "who": "Entertainment venues",
          "body": "Big walls need big letters. Slick City Action Park, Emporium Games, and Coronation Theater and Bar are examples."
        },
        {
          "who": "Property managers and contractors",
          "body": "We work from your plan set or your tenant criteria. See how we work with [property managers](/property-managers) and [general contractors](/general-contractors)."
        }
      ]
    },
    sections: [
      {
        heading: "What are channel letter signs?",
        body:
          "Channel letters are individually fabricated metal-and-acrylic letters that form your business name or logo on a storefront. Each letter is its own \"channel\" housing LED lighting. Front-lit letters glow through a colored acrylic face; reverse-lit (halo) letters cast a backlit glow onto the wall behind them; and you can combine both for a premium look. They are durable, weather-rated for the Gulf Coast climate, and far more visible than flat or printed signs. You can see finished sets we've installed for Copper Espresso Bar, Slick City Action Park, and Luce Avenue Coffee on [our work page](/portfolio).",
      },
      {
        heading: "How do you build channel letters?",
        body:
          "Every set starts as a vector pattern. A CNC router cuts the translucent acrylic faces and the aluminum backs, then a channel bender folds pre-painted aluminum coil into each letter's side walls, called returns. Trim cap seals the face edge, rows of self-adhesive LED modules line the inside of each letter, and everything wires to a low-voltage power supply. We bench-test every letter lit before it leaves the shop. On install day we tape a full-size paper pattern to your fascia, level it, drill on the marks, mount the letters flush or on a painted raceway, and seal every wall penetration with silicone. Already have letters that have gone dark? Our [sign repair team](/services/sign-repair) fixes and relights channel letters, including sets we didn't build.",
      },
      {
        heading: "Front-lit, halo-lit, or both: which style fits your storefront?",
        body:
          "Front-lit letters have a translucent acrylic face with LEDs inside, so the whole letter glows in your brand color. They read clearly from the road at night and suit most retail storefronts. If your building sits far back from the street, a [pole or pylon sign](/services/pole-signs) at the road does the job letters on the fascia can't. Halo-lit, or reverse-lit, letters have a solid metal face with the LEDs aimed backward. They cast a soft glow onto the wall behind them, which looks upscale on restaurants, salons, and brick or dark facades. The halo letters we built for Luce Avenue Coffee and Coronation Theater and Bar are good examples on [our work page](/portfolio). You can also combine both: a front-lit letter mounted on a lit backplate gives you a colored glow behind a bright face. We show each option in your mockup so you can compare them on your actual building.",
      },
      {
        heading: "Should your letters go on a raceway or mount flush?",
        body:
          "There are two ways to attach channel letters. On a raceway, the letters mount to a slim aluminum box that runs behind them, painted to match your wall. The power supplies live inside that box, so only a few holes go into the building, and landlords often prefer it for exactly that reason. Flush mounting attaches each letter straight to the wall with the wiring passing through behind it. It looks cleaner because nothing shows between the letters, but it needs more wall penetrations and access behind the fascia. Your landlord's sign criteria and the wall construction usually decide which one is right, and we confirm both during the site survey.",
      },
      {
        heading: "What do we need to start your channel letter design?",
        body:
          "Four things get a design moving. Your storefront address, so we can check which city or county reviews the sign. A few photos of the building that show the sign band and the wall the letters will mount to. Your lease's sign criteria, if the center has them, because they often set letter height, colors, and mounting before the city ever sees the sign. And your logo files, ideally vector art such as an AI, EPS, SVG, or PDF file. If you only have an image, send what you have and we'll tell you whether it needs to be redrawn. From there we visit for exact measurements and a power check, then send a mockup of the letters on your actual building with an itemized estimate. City reviewers also expect permit drawings to show how the letters attach to the wall and the electrical load, so we draw those details from the site survey, not from guesswork.",
      },
      {
        heading: "What do landlords look for in channel letter sign criteria?",
        body:
          "Most Houston shopping centers and office parks publish sign criteria that tenants must follow. They commonly set the size of the sign band, the maximum letter height, the colors you can use, whether letters must be lit and how, and whether a raceway is required. Some larger landlords only allow individually lit letters on their storefronts. A sign can meet city code and still fail the landlord's review, so we read your lease criteria before we design. We help with landlord approvals by preparing the drawings and mockups they ask for, so your sign is approved before fabrication starts.",
      },
      {
        heading: "Do you install channel letters outside Houston?",
        body:
          "Yes. We build and install channel letters across the Houston area, including Katy, Sugar Land, The Woodlands, Cypress, Pearland, Spring, and Pasadena. Each city handles sign permits a little differently, and suburbs like Katy and Sugar Land add county, planned-development, or association reviews on top of the city permit. Outside any city limits, in unincorporated Harris County areas such as most of Spring and Cypress, Harris County issues the sign permit itself. For the details in three of our busiest areas, see [channel letter signs in Katy](/channel-letter-signs-katy-tx), [channel letter signs in Sugar Land](/channel-letter-signs-sugar-land-tx), and [channel letter signs in The Woodlands](/channel-letter-signs-the-woodlands-tx). If you're still weighing sign types, our comparison of [channel letters vs cabinet signs](/blog/channel-letters-vs-cabinet-signs) covers the trade-offs.",
      },
      {
        heading: "How much do channel letters cost in Houston?",
        body:
          "Pricing depends on letter size, lighting style, mounting method, and whether a raceway or backer is required by your landlord. Small interior-tenant sets start lower, while large illuminated exterior sets for multi-tenant centers cost more. Rather than guess, we give you a firm written quote within one business day of seeing your storefront photos or a site visit, including permit and installation costs, with no surprise fees later. Our published ranges for every sign type are on the [Houston sign pricing page](/pricing).",
      },
      {
        heading: "Do you handle sign permits and city code?",
        body:
          "Yes. Houston Sign Crafters pulls the City of Houston sign permits and confirms your sign meets local code and your landlord's criteria before fabrication. Permitting trips up a lot of business owners: wrong size, wrong illumination, or missing approvals can mean a costly redo. We manage that process so your install passes inspection the first time. Every city around Houston handles signs differently, and our [sign permit guide](/sign-permits) breaks down what Houston, Katy, Sugar Land, and the other jurisdictions each require.",
      },
      {
        heading: "Who's allowed to install illuminated channel letters in Texas?",
        body:
          "In Texas, wiring an electric sign is licensed work. The Texas Department of Licensing and Regulation (TDLR) requires a business that designs, builds, installs, or services electric signs to hold an Electrical Sign Contractor license, and that business must employ a licensed Master Electrician or Master Sign Electrician as its master of record. Houston Sign Crafters holds the Electrical Sign Contractor license, with a master-licensed electrician on staff, so the same company that builds your letters can legally wire and connect them. If you're comparing sign companies, ask each one for its TDLR license number. You can check it on TDLR's public license search in about a minute.",
      },
      {
        heading: "Do larger channel letter signs need engineering?",
        body:
          "Sometimes. The City of Houston's sign plan review checklist calls for sealed, signed engineering drawings, analyzed to the building code the city has adopted, when an individual wall sign is more than 8 feet tall or larger than 60 square feet. Reviewers also check the design against the city's wind-speed requirements and expect the drawings to show the sign's electrical load. Most single-storefront letter sets come in under those limits. Bigger signs, like tall stacked logos or long runs of letters on a large building, may need an engineer's stamp. When yours does, we coordinate the engineer and include that cost in your itemized estimate.",
      },
      {
        heading: "How long does a channel letter project take?",
        body:
          "A typical project runs a few weeks from approved design to installation, depending on permit turnaround and letter size. We start with a free design mockup so you see exactly how the sign looks on your building, then move to fabrication once you approve. If you have a hard deadline, like a grand opening or lease requirement, tell us and we'll tell you honestly whether we can hit it.",
      },
    ],
    faqs: [
      { q: "Are channel letters illuminated?", a: "Most are. We build front-lit, reverse-lit (halo), and combination letters using energy-efficient, UL-listed LEDs. Non-illuminated dimensional letters are also available if your location doesn't allow lighting." },
      { q: "Will my channel letters meet my landlord's sign criteria?", a: "Yes. We review your lease sign criteria and the City of Houston code before we build, so the finished sign is approved on both sides and passes inspection." },
      { q: "What warranty do you offer?", a: "Channel letters come with a 5-year warranty on materials and workmanship, including the LED lighting." },
      { q: "Can you match my exact brand colors?", a: "Yes. We color-match acrylic faces and vinyl to your brand standards and show you the match in the design mockup before fabrication." },
      { q: "What is a raceway and will my landlord require one?", a: "A raceway is a slim aluminum box, painted to match your wall, that holds the wiring and power supplies behind the letters. Many Houston landlords require one because it means fewer holes in the building. We check your lease criteria and tell you before we build." },
      { q: "How long does a City of Houston sign permit take?", a: "Most City of Houston sign permits come back in about 4 to 11 days. We prepare the application, submit it, and handle any corrections, so permitting and fabrication overlap instead of stacking up." },
      { q: "How much do channel letters cost in Houston?", a: "Channel letter signs run about $2,000 to $20,000 and up installed. Non-lit sets start around $2,000, most illuminated sets for a single storefront land between $4,000 and $12,000, and large custom logo systems can reach $25,000 or more. Size, letter count, lighting style, and mounting drive the price. Your estimate itemizes design, permits, fabrication, and installation." },
      { q: "How long does a channel letter sign take from order to install?", a: "We install 4 to 5 weeks after the permit is approved. Counting the permit wait, a project typically runs 6 to 8 weeks from approved design to installation. Permit turnaround is the biggest variable, so we give you a schedule with your estimate and sequence the permit and the build in parallel where we can. Tell us up front if you have a grand opening date." },
      { q: "Do channel letters need a permit in Houston?", a: "Yes. Houston requires a sign permit before a permanent business sign goes up, most sign permits are issued only to licensed sign contractors, and illuminated letters also need a separate electrical permit. We prepare the permit package and pull both as part of your project." },
      { q: "What is the difference between channel letters and a cabinet sign?", a: "Channel letters are individual lit letters, each a metal box with an acrylic face, mounted to the wall or a raceway. A cabinet sign is one lit box with the whole design on its face. Channel letters cost more but look more custom and are what most landlords and cities prefer on storefronts. Cabinets suit busy artwork and pylon panels." },
      { q: "Do I get to see the sign before you build it?", a: "Yes. After the site survey, we send a free design mockup with your sign's dimensions and an itemized estimate within one business day. The mockup shows the letters on a photo of your actual building, sized to what the city and your landlord allow, so changes happen while they are still just pixels." },
      { q: "Do you install channel letters in San Antonio and Austin?", a: "Yes. We have local staff in both cities who handle the site survey and the installation, and the letters are built in our Houston shop. Each city and suburb has its own sign code, so we check the rules for your address before we design." },
      { q: "What keeps channel letters from going dark?", a: "Quality parts and a warranty. Our letters are built UL-certified with LED modules and power supplies rated for Gulf Coast heat, and every sign carries a 5-year warranty on materials and workmanship, lighting included. If a section ever goes dark, you call the people who built it." },
      { q: "Is Houston Sign Crafters licensed to install electric signs?", a: "Yes. We hold a Texas Electrical Sign Contractor license from TDLR, with a master-licensed electrician on staff, so our own crew can wire and connect illuminated signs." },
      { q: "Who issues sign permits outside Houston city limits?", a: "It depends on the address. Suburban cities like Katy and Sugar Land issue their own sign permits, and in unincorporated Harris County, including most of Spring and Cypress, the county's engineering department permits on-premise signs. We confirm the right office during the site survey." },
    ],
    process: [
      { t: "Send photos and a rough size", b: "Snap your storefront and tell us the name going up. We review it and call you within one business day to make sure we're a good fit." },
      { t: "We survey your site", b: "Exact measurements, mounting surface, and power check at your storefront." },
      { t: "Free mockup with your estimate", b: "The sign on a photo of your actual building, with an itemized estimate: design, permit, build, and install." },
      { t: "We clear the red tape", b: "City permit pulled and landlord sign criteria checked before anything gets built." },
      { t: "Built here, installed by our crew", b: "Cut, wired, and bench-tested lit in our Houston shop, then mounted, sealed, and checked lit at dusk. 5-year warranty." },
    ],
    related: ["monument-signs", "wall-graphics", "custom-banners"],
  },

  // The umbrella page for the searcher's own word: "storefront sign". Added
  // 2026-08-31 for the Google Ads Store Front campaign (highest spend, had no
  // matching landing page) and the "storefront signage" organic volume.
  // order 1.5 slots it right after channel letters without renumbering.
  "storefront-signs": {
    slug: "storefront-signs",
    name: "Storefront Signs",
    shortName: "Storefront Signs",
    formLabel: "Storefront Sign",
    order: 1.5,
    icon: "bolt",
    img: "/portfolio/peachcobbler.jpg",
    portfolioIds: ["peach-cobbler-factory", "jamaica-pon-di-road", "ss-perfumes"],
    testimonialIndex: 3,
    metaTitle: "Storefront Signs in Houston, TX",
    metaDescription:
      "Custom storefront signs in Houston, TX: lit channel letters, cabinet signs, dimensional letters, and window graphics. Designed, permitted, and installed in-house. Free quote in one business day.",
    h1: "Storefront Signs in Houston, TX",
    // Card text on /services and /portfolio; the hero line below answers the search directly.
    cardText:
      "The sign over your door, done right: designed, built, permitted, and installed by one Houston crew.",
    heroSubtitle:
      "Houston Sign Crafters designs, builds, and installs storefront signs in Houston. Most lit channel letter signs cost $4,000 to $12,000 installed and take 6 to 8 weeks from approved design.",
    answer:
      "A storefront sign names your business on the front of your building. It is usually one of four things: lit channel letters, a cabinet (lightbox) sign, non-lit dimensional letters, or window graphics. Most Houston storefronts use lit channel letters because they read day and night. Houston Sign Crafters builds storefront signs in its own Houston shop and installs them with its own crew, 4 to 5 weeks after the permit is approved. We help with the city permit and landlord approval, and every sign carries a 5-year warranty. After a free site survey, you get a mockup on a photo of your storefront and an itemized estimate within one business day.",
    // Depth blocks (2026-11-25): photos per option, published prices, specs from our
    // permit drawings, named jobs, buyer types and verified city rules. Facts only;
    // sources are the permit drawings, data/pricing.js and app/sign-permits.
    options: {
      "heading": "The four kinds of storefront sign",
      "items": [
        {
          "name": "Lit channel letters",
          "id": "peach-cobbler-factory",
          "body": "Individual letters with LEDs inside. The standard for retail and restaurants, and what most landlord criteria ask for."
        },
        {
          "name": "Cabinet or lightbox",
          "id": "go-church",
          "body": "One lit box that carries your whole logo. A good fit when the logo is detailed or the sign band is short."
        },
        {
          "name": "Non-lit dimensional letters",
          "id": "xo-books",
          "body": "Cut letters with no lighting, for a clean look on a storefront that does not need to be seen at night."
        },
        {
          "name": "Window graphics",
          "id": "emporium-games",
          "body": "Cut or printed vinyl on the glass for hours, services, and branding. Often added to a letter set."
        }
      ]
    },
    priceTable: {
      "heading": "What a storefront sign costs in Houston",
      "columns": [
        "Sign type",
        "Typical installed price",
        "What it is"
      ],
      "rows": [
        [
          "Non-lit dimensional letters",
          "$2,000 – $8,000+",
          "Cut letters with no lighting."
        ],
        [
          "Front-lit channel letters",
          "$3,000 – $15,000+",
          "The standard lit storefront sign."
        ],
        [
          "Raceway-mounted letter sets",
          "$3,500 – $18,000+",
          "Lit letters on a painted box that carries the wiring."
        ],
        [
          "Letters with a lit logo",
          "$5,000 – $25,000+",
          "A letter set plus a fabricated, lit logo."
        ]
      ],
      "note": "Prices include fabrication, the permit, and installation. Most single lit storefronts land between $4,000 and $12,000. Cabinet signs and window graphics are priced per job. See every range on our [pricing page](/pricing)."
    },
    specs: {
      "heading": "How we build a storefront cabinet sign",
      "rows": [
        [
          "Face",
          "3/16-inch white acrylic, with your artwork in vinyl."
        ],
        [
          "Returns (the sides)",
          "4 inches deep, with a 1-inch trim cap."
        ],
        [
          "Back",
          ".063 aluminum composite panel."
        ],
        [
          "Lighting",
          "White LED modules in rows across the back."
        ],
        [
          "Listing",
          "UL-listed, like every lit sign we build."
        ]
      ],
      "note": "From our permit drawing for the Town Square Socialhouse logo cabinet. Letter specs are on our [channel letters page](/services/channel-letters)."
    },
    jobs: {
      "heading": "Storefront signs we built",
      "items": [
        {
          "id": "ss-perfumes"
        },
        {
          "id": "gyro-king"
        },
        {
          "id": "jamaica-pon-di-road"
        },
        {
          "id": "cane-island-nails-spa"
        },
        {
          "id": "treehouse-cafe-n-grill"
        },
        {
          "id": "1929-po-boy-kitchen"
        }
      ]
    },
    sections: [
      {
        heading: "What counts as a storefront sign?",
        body:
          "Four things, mostly. [Channel letter signs](/services/channel-letters) are individually built, usually LED-lit letters mounted to your fascia, the standard for retail and restaurants. Cabinet signs (lightboxes) put your whole logo on one internally lit panel. Dimensional letters are non-lit cut letters for a cleaner, architectural look. Window graphics turn your glass into signage for hours, offers, and branding. Many storefronts combine two or more, like the letters-plus-cabinet builds you can see on [our work page](/portfolio).",
      },
      {
        heading: "Which type is right for my storefront?",
        body:
          "Start with three questions. Does your landlord's sign criteria require a specific type? Strip centers and multi-tenant buildings usually do, and we read your lease criteria before designing. Do you need to be seen at night? If yes, lit channel letters or a cabinet. What does your budget look like? Dimensional letters and window graphics cost less than lit signs. We'll recommend the right build after seeing a photo of your storefront, and the mockup shows it on your actual building before you commit.",
      },
      {
        heading: "How much does a storefront sign cost in Houston?",
        body:
          "Most lit storefront signs are channel letter sets, which run $3,000 to $15,000 and up installed depending on size, lighting, and mounting, with most single storefronts landing between $4,000 and $12,000. Window graphics and dimensional letters cost less, and large multi-tenant work costs more. You get a firm written quote within one business day, with permit and installation included, and our published ranges for every sign type are on the [Houston sign pricing page](/pricing).",
      },
      {
        heading: "Do storefront signs need a permit?",
        body:
          "Exterior storefront signs almost always need a sign permit, and your landlord usually has to approve the design too. We handle both: we check your lease criteria, pull the city permit, and build to code so the install passes inspection the first time. Rules differ by city, and our [sign permit guide](/sign-permits) covers what Houston, Katy, Sugar Land, and the other local jurisdictions require.",
      },
      {
        heading: "How is the sign built and installed?",
        body:
          "Lit letters are cut and bent in our Houston shop, wired with LED modules, and bench-tested before they ship. The full build process is on our [channel letters page](/services/channel-letters). On install day our own crew levels a full-size pattern on your fascia, mounts the sign, seals every penetration, and checks it lit. One crew from mockup to light-up, no subcontractors, and a 5-year warranty on the work.",
      },
      {
        heading: "What if drivers can't see my storefront from the street?",
        body:
          "Letters on the building only work when people can see the building. If your storefront sits back from the road, add a sign at the street. A [monument sign](/services/monument-signs) at the driveway names your business at eye level for passing cars. In a shopping center, a tenant panel on the [pole or pylon sign](/services/pole-signs) does the same job. We can design both as one project, so the colors, the lighting, and the permit package all match.",
      },
      {
        heading: "Already have a storefront sign that's dark or damaged?",
        body:
          "You may not need a new sign. We fix dead letters and failed lighting, reface faded cabinets, and retrofit older signs to LED, including signs other companies built. We diagnose the problem on site and give you an itemized quote for the fix. See how [sign repair in Houston](/services/sign-repair) works.",
      },
    ],
    faqs: [
      { q: "What is the most popular storefront sign type?", a: "Lit channel letters. They read clean day and night, meet most landlord sign criteria, and are the standard for Houston retail, restaurants, and offices." },
      { q: "Can you match my sign to my logo and brand colors?", a: "Yes. We color-match faces, returns, and vinyl to your brand and show you the match in a design mockup on a photo of your actual storefront before fabrication." },
      { q: "My landlord has sign criteria. Can you work with that?", a: "Yes, we do it constantly. Send us the sign criteria page from your lease and we design to it, so approval from your landlord and the city both go smoothly." },
      { q: "How long does a storefront sign take?", a: "Most lit storefront signs take a few weeks from approved design to installation, driven mostly by permit turnaround. Tell us your opening date and we'll tell you honestly whether we can hit it." },
      { q: "Do you remove the old sign?", a: "Yes. We take down the previous tenant's sign, patch and seal the mounting points, and install yours in its place as part of the job." },
      { q: "Is the sign covered by a warranty?", a: "Yes. Materials and workmanship, LED lighting included, are covered for 5 years." },
      { q: "How much does a storefront sign cost in Houston?", a: "Most lit storefront signs are channel letter sets, which run about $2,000 to $20,000 and up installed, with most single-storefront illuminated sets between $4,000 and $12,000. A non-lit set starts around $2,000. We give you a written, itemized estimate for your exact sign rather than a range." },
      { q: "Do I need a permit for a storefront sign in Houston?", a: "Yes, for any permanent sign. Houston issues most sign permits only to licensed sign contractors, and a lit sign also needs an electrical permit. We confirm the rules for your address, prepare the permit package, and pull the permits as part of the job." },
      { q: "What happens after I ask for a quote?", a: "We call you to confirm the project is a good fit, then come out for a free site survey and take exact measurements. After the site survey, we send a free design mockup with your sign's dimensions and an itemized estimate within one business day. Once you approve, we handle the permits, build the sign in our Houston shop, and install it with our own crew." },
      { q: "Can you help with my landlord's sign approval?", a: "Yes. Most shopping centers have sign criteria that the landlord must approve before the city will. We help with landlord approvals by designing to the criteria and preparing the drawings and renderings their review needs." },
      { q: "Can you put up a storefront sign in San Antonio or Austin?", a: "Yes. We have local staff in both cities for surveys and installation, and every sign is built in our Houston shop. We also serve their suburbs, including New Braunfels, Schertz, Boerne, Round Rock, Georgetown, and Pflugerville." },
      { q: "Can you rush a storefront sign for a grand opening?", a: "Sometimes. Fabrication can move fast, but city permits and electrical inspections have their own timelines that cannot be skipped. Tell us the opening date on the first call and we will say honestly what is realistic." },
    ],
    process: [
      { t: "Send a photo of your storefront", b: "Snap the front of your space and tell us the name going up. We review it and call you within one business day." },
      { t: "We survey your site", b: "Exact measurements, mounting surface, and power check at your storefront." },
      { t: "Free mockup with your estimate", b: "The sign on a photo of your actual building, with an itemized estimate: design, permit, build, and install." },
      { t: "We clear the red tape", b: "Landlord sign criteria checked and the city permit pulled before anything gets built." },
      { t: "Built here, installed by our crew", b: "Old sign down, new sign mounted, sealed, and checked lit. 5-year warranty." },
    ],
    related: ["channel-letters", "wall-graphics", "interior-signs"],
  },

  "monument-signs": {
    slug: "monument-signs",
    name: "Monument Signs",
    shortName: "Monument Signs",
    order: 2,
    icon: "marker",
    img: "/portfolio/kirkwood.jpg",
    // New ground-up monuments ONLY on this page (Rameel 2026-12-23: "only ground up monuments").
    // No pylons, repairs, refaces, digital displays or retrofits here. Google Ads lands on it.
    portfolioIds: ["coopwoods-air-conditioning", "kirkwood-tech-center"],
    testimonialIndex: 2,
    metaTitle: "Monument Signs in Houston, TX",
    metaDescription:
      "New monument signs in Houston, TX, built from the ground up: design, engineering, permits, foundation, masonry, and installation. Free design mockup.",
    h1: "Monument Signs in Houston, TX",
    // Card text on /services and /portfolio; the hero line below answers the search directly.
    cardText:
      "New monument signs built from the ground up, from the foundation to the finished sign.",
    heroSubtitle:
      "Houston Sign Crafters builds new monument signs in Houston, from the foundation to the finished sign. They cost $6,000 to $50,000 or more installed, and most projects take 10 to 12 weeks.",
    answer:
      "A monument sign is the low, freestanding sign at your driveway or entrance that names your business, school, office park, or community from the street. Houston Sign Crafters builds new monument signs from the ground up: design, engineering, permits, foundation, base, sign, and installation. Prices run from $6,000 to $50,000 or more installed, and masonry, foundations, and engineering drive the range. Plan on 10 to 12 weeks for most projects. The base can be brick, stone, or aluminum, and the sign can be lit for night visibility. Send us the location, or your plans if you have them. After a free site survey, you get a design mockup with an itemized estimate.",
    // Depth blocks (2026-11-25): photos per option, published prices, specs from our
    // permit drawings, named jobs, buyer types and verified city rules. Facts only;
    // sources are the permit drawings, data/pricing.js and app/sign-permits.
    options: {
      "heading": "What a monument sign can look like",
      "items": [
        {
          "name": "Brick base with a tenant directory",
          "id": "kirkwood-tech-center",
          "body": "A masonry base with a lit cabinet and a panel for each tenant, at an office park in Stafford."
        },
        {
          "name": "Brick monument for one business",
          "id": "coopwoods-air-conditioning",
          "body": "A single-name sign on a brick base at the street, for a business with its own frontage."
        }
      ]
    },
    priceTable: {
      "heading": "What a monument sign costs in Houston",
      "columns": [
        "",
        "Typical figure",
        "Notes"
      ],
      "rows": [
        [
          "Installed price",
          "$6,000 – $50,000+",
          "Size, base material, lighting, and the foundation move the price."
        ],
        [
          "Timeline",
          "10 – 12 weeks",
          "Includes design, engineering where needed, the permit, and installation. Size does not change it."
        ]
      ],
      "note": "Every range we publish is on our [pricing page](/pricing)."
    },
    specs: {
      "heading": "How we build a lit monument",
      "rows": [
        [
          "Size on a recent job",
          "8 feet wide, 6 feet high, and 16 inches deep (Clear Lake Medical Plaza)."
        ],
        [
          "Frame",
          "Shop-welded steel and aluminum tube."
        ],
        [
          "Faces",
          "3/16-inch white acrylic."
        ],
        [
          "Lighting",
          "LEDs built into the cabinet."
        ],
        [
          "Base",
          "Masonry, stone, or aluminum, matched to your building."
        ]
      ],
      "note": "From our permit drawings for the Clear Lake Medical Plaza monument."
    },
    rules: {
      "heading": "Monument sign rules by city",
      "columns": [
        "Where",
        "What the rules say"
      ],
      "rows": [
        [
          "City of Houston",
          "Most sign permits go only to licensed sign contractors. The city's stated processing time is 4 to 11 business days."
        ],
        [
          "Sugar Land",
          "Size is capped by district: 36 square feet and 4 feet tall in residential areas, 60 square feet and 6 feet tall in nonresidential areas, and 100 square feet and 10 feet tall with US-59 frontage. Permits are valid for 180 days."
        ],
        [
          "Pasadena",
          "Needs a scaled site plan, structural and electrical designs, an elevation drawing, and landscaping around the sign. The foundation is inspected before concrete is poured."
        ],
        [
          "Pearland",
          "The design of every permanent sign must be certified by a professional engineer."
        ],
        [
          "Spring and Cypress",
          "Harris County issues the permit in unincorporated areas. Ground signs 30 feet or taller need engineer-sealed foundation drawings."
        ]
      ],
      "note": "Read from each office's published rules in August 2026. Sources and links are on our [sign permits page](/sign-permits)."
    },
    buyers: {
      "heading": "Who buys monument signs",
      "items": [
        {
          "who": "General contractors and developers",
          "body": "Building from an architect's drawings? Send us the plans and we price the monument from them, with an itemized estimate."
        },
        {
          "who": "Schools and churches",
          "body": "A monument at the entrance names the campus from the road. We match the masonry and colors to your buildings."
        },
        {
          "who": "Subdivisions and HOAs",
          "body": "An entrance monument names the neighborhood. We design it to your development's sign criteria."
        },
        {
          "who": "Office parks and multi-tenant buildings",
          "body": "One sign at the entrance names every tenant. Kirkwood Tech Center uses a brick monument with a tenant directory. See how we work with [property managers](/property-managers)."
        },
        {
          "who": "Medical plazas",
          "body": "Patients need to find the right driveway. At Clear Lake Medical Plaza we did the monument at the street and the lit letters on the building."
        },
        {
          "who": "Businesses with their own street frontage",
          "body": "A monument at the road works when the building sits back from traffic. Coopwood's Air Conditioning has one."
        }
      ]
    },
    sections: [
      {
        heading: "What is a monument sign?",
        body:
          "A monument sign is a low-profile freestanding sign mounted on a base rather than on tall poles. It typically combines a structural base (brick, stone veneer, stucco, or aluminum) with a sign face that carries your name and logo, or a directory of tenant names. Because they sit at eye level near the road, monuments are excellent for driver visibility and curb appeal. The [Kirkwood Tech Center monument](/portfolio) is a recent example, a brick base with a stacked tenant directory for an office park.",
      },
      {
        heading: "How do you build monument signs?",
        body:
          "We start with the foundation. When size or wind load calls for it, we coordinate stamped engineering before the footing is poured. The structure is a welded square-tube frame skinned with an aluminum cabinet. The base gets brick, stone veneer, stucco, or a painted aluminum finish to match your building. Faces are routed aluminum or acrylic, with push-through acrylic letters when you want a premium lit look at night. Lighting wires back through an access panel, so it can be reached without opening the whole sign.",
      },
      {
        heading: "Where are monument signs used in Houston?",
        body:
          "You'll see them at office buildings, medical and dental practices, retail centers, churches, schools, apartment communities, and master-planned neighborhoods across Houston and suburbs like Katy, Sugar Land, and The Woodlands. They're frequently required by deed restrictions and development sign criteria, which we review before designing.",
      },
      {
        heading: "Can monument signs be illuminated?",
        body:
          "Yes. We offer internally illuminated faces, external (ground or gooseneck) lighting, and push-through acrylic lettering for a premium nighttime look. Illumination keeps your address visible after dark, important for restaurants, medical offices, and any business with evening hours.",
      },
      {
        heading: "Do you handle permits and engineering?",
        body:
          "We do. Monument signs often require permits and, depending on size and wind-load requirements, stamped engineering. Houston Sign Crafters manages permitting and coordinates any required engineering so your sign is code-compliant and built to withstand Gulf Coast wind. Requirements differ by city and county, and our [sign permit guide](/sign-permits) explains what each Houston-area jurisdiction asks for.",
      },
    ],
    faqs: [
      { q: "How long does a monument sign take to build?", a: "Plan on 10 to 12 weeks for most projects. Monument signs take longer than wall signs because of the engineering, the permit, and the foundation. We give you a realistic timeline with your quote." },
      { q: "Can you build from an architect's plans?", a: "Yes. Send us the drawings and we price the monument from them, with an itemized estimate. We coordinate the engineering and help with the permit." },
      { q: "Will it match my building and brand?", a: "Yes. We match masonry, colors, and finishes to your building and brand, and show it in a design mockup before construction." },
      { q: "How much does a monument sign cost in Houston?", a: "Most monument signs run $6,000 to $50,000 and up installed, depending on size, base material, illumination, and engineering. Our pricing page lists the full ranges, and your written quote itemizes everything." },
      { q: "Should I get a monument sign or a storefront sign first?", a: "For most businesses the storefront sign comes first, because it is what customers read from the parking lot and the road. A monument sign usually makes sense as part of a larger package, for a center entrance, or where the building sits far back from the street. We will tell you honestly whether a monument earns its cost for your site." },
      { q: "Does a monument sign need engineering?", a: "Often, yes. It depends on the city and the size of the sign. Pearland requires a professional engineer to certify the design of every permanent sign that needs a permit, and unincorporated Harris County asks for engineer-sealed foundation drawings on ground signs 30 feet or taller. A monument's base and foundation are part of that. We coordinate the engineer and include it in the permit package." },
      { q: "Do you build multi-tenant monument signs for property managers?", a: "Yes. We design and build new multi-tenant monuments with a panel for each tenant, sized to your building and the city's sign rules." },
      { q: "Can a monument sign be lit?", a: "Yes. Monument signs can be internally lit, with lit faces or push-through letters, or externally lit with ground fixtures. Lit monuments sit at the top of the price range and need an electrical permit, which we pull with the sign permit." },
      { q: "What is the process for a monument sign?", a: "We call to confirm fit, survey the site for measurements and utilities, then send a design mockup and an itemized estimate that separates design, engineering, permits, materials, and installation. After approval we pull the permits, build the sign, pour the foundation, and install. Most projects run 10 to 12 weeks." },
    ],
    process: [
      { t: "Send the location or your plans", b: "Show us where the sign goes and what should be on it. We review it and call you within one business day." },
      { t: "Site survey", b: "Sightlines, setbacks, utilities, and exact measurements at your location." },
      { t: "Design mockup with your estimate", b: "The monument designed to your brand and your development's criteria, with an itemized estimate." },
      { t: "Permits and engineering", b: "We pull the permit and coordinate stamped engineering when wind load or size requires it." },
      { t: "Build and installation", b: "Welded frame, finished cabinet, masonry base, footing, crane set, and cleanup by our own crew. 5-year warranty." },
    ],
    related: ["channel-letters", "storefront-signs", "interior-signs"],
  },

  // Added 2026-09-19 per Rameel: pole/pylon signs are a named core product
  // (exterior $4k+ focus) but had no page — "pole signs houston" searches had
  // nowhere to land. order 2.5 slots it right after monuments.
  "pole-signs": {
    slug: "pole-signs",
    name: "Pole & Pylon Signs",
    shortName: "Pole Signs",
    order: 2.5,
    icon: "marker",
    img: "/portfolio/athome.jpg",
    portfolioIds: ["at-home-shopping-center", "kirkwood-tech-center"],
    testimonialIndex: 2,
    metaTitle: "Pole Signs & Pylon Signs in Houston, TX",
    metaDescription:
      "Custom pole and pylon signs in Houston, TX: design, engineering, permitting, fabrication, and crane installation for shopping centers and highway sites.",
    h1: "Pole & Pylon Signs in Houston, TX",
    // Card text on /services and /portfolio; the hero line below answers the search directly.
    cardText:
      "High-visibility freestanding signage for shopping centers, pad sites, and highway frontage, designed, managed, and installed by one Houston team.",
    heroSubtitle:
      "Houston Sign Crafters designs, builds, and installs pole and pylon signs in Houston for shopping centers, pad sites, and highway frontage. Our own crew installs them with our own cranes.",
    answer:
      "A pole sign, also called a pylon sign, lifts your name above the road on one or two steel supports so drivers can see it from a distance. Houston Sign Crafters builds the sign cabinets in its Houston shop and installs them with its own crew. The job includes a design mockup, stamped engineering and wind-load calculations when the height requires them, help with the city or county permit, and crane installation. Most projects run several weeks to a few months, depending on the jurisdiction. The cost depends on height, steel, footing, and lighting, so we price each site after a free survey and send an itemized estimate.",
    // Depth blocks (2026-11-25): photos per option, published prices, specs from our
    // permit drawings, named jobs, buyer types and verified city rules. Facts only;
    // sources are the permit drawings, data/pricing.js and app/sign-permits.
    options: {
      "heading": "Pole and pylon work we have built",
      "items": [
        {
          "name": "Multi-tenant pylon",
          "id": "at-home-shopping-center",
          "body": "One tall structure that carries every tenant's panel. It is the sign that pulls drivers into a shopping center. See [shopping center signs](/shopping-center-signs)."
        },
        {
          "name": "Single-business pylon cabinet",
          "id": "zesty-cleaners",
          "body": "A lit cabinet on its own structure, for a business that needs to be seen from the road. This one is in Cypress."
        },
        {
          "name": "New tenant panel",
          "id": "flying-biscuit-cafe",
          "body": "When a tenant moves in, the panel on the center's pylon changes. We built this one for Flying Biscuit Cafe in Magnolia."
        },
        {
          "name": "Lit panel in an existing pylon",
          "id": "mash-dogs-burgers",
          "body": "A new lit face for a lightbox that is already on the pylon."
        }
      ]
    },
    rules: {
      "heading": "Pole and pylon sign rules by city",
      "columns": [
        "Where",
        "What the rules say"
      ],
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
          "Pylon signs need a scaled site plan, structural and electrical designs, an elevation drawing, and landscaping. The foundation is inspected before concrete is poured."
        ],
        [
          "Pearland",
          "The design of every permanent sign must be certified by a professional engineer."
        ],
        [
          "Sugar Land",
          "Electronic signs and revolving or moving signs are prohibited."
        ]
      ],
      "note": "Read from each office's published rules in August 2026. Sources and links are on our [sign permits page](/sign-permits)."
    },
    jobs: {
      "heading": "More pylon panels we built",
      "items": [
        {
          "id": "luxe-lash-studio"
        },
        {
          "id": "soi-brow-threading-salon"
        },
        {
          "id": "town-square-socialhouse"
        }
      ]
    },
    sections: [
      {
        heading: "What is a pole sign, and how is it different from a monument?",
        body:
          "Both are freestanding signs, but they solve different problems. A [monument sign](/services/monument-signs) sits low on a solid base and works at driveway distance. A pole sign raises the cabinet ten, twenty, or more feet in the air so it reads from much farther away — which is why shopping centers near highways, gas stations, and drive-thru restaurants use them. A pylon sign is the wider version of the same idea: a broad tower, often wrapped in aluminum or masonry-look cladding, that carries a main cabinet plus a stack of tenant panels. The [At Home Shopping Center pylon](/portfolio) is a real example — individual illuminated tenant panels facing a high-traffic road.",
      },
      {
        heading: "What does a multi-tenant pylon do for a shopping center?",
        body:
          "For a retail center, the pylon is shared real estate: every tenant gets a lit panel at the road, and the center itself gets an anchor identity above them. We build tenant panels so they swap individually — when a tenant changes, the new panel slides in without touching the rest of the sign. Property managers appreciate that the wiring runs through serviceable access, so one dark panel doesn't mean opening the whole cabinet. If you manage a center, we can also reface or upgrade an existing pylon rather than replace it; see our [sign repair and refurbishment page](/services/sign-repair).",
      },
      {
        heading: "How do engineering and wind load work for tall signs?",
        body:
          "Height is what separates pole signs from everything else we build. A tall freestanding structure on the Gulf Coast has to be engineered for hurricane-zone wind loads: stamped drawings, a properly sized steel support, and a concrete footing designed for the soil and the sign's height and area. Jurisdictions around Houston commonly require sealed engineering before they'll issue a permit for a tall ground sign — unincorporated Harris County, for example, asks for engineered plans on taller structures. We coordinate the licensed structural engineer, the drawings, and the footing spec as part of the project, not as your homework.",
      },
      {
        heading: "Do pole signs need a permit in Houston?",
        body:
          "Yes — a freestanding sign of any real height needs a permit everywhere in the Houston area, and the issuing office depends on the address: City of Houston Sign Administration inside city limits, the county for unincorporated areas, and different rules again in Katy, Sugar Land, and the other suburbs. Height and size limits also vary by jurisdiction, which affects what we design in the first place. We confirm the correct office and the applicable limits during the site survey, then prepare and submit the permit package. Our [sign permit guide](/sign-permits) breaks down each jurisdiction with links to the official sources.",
      },
      {
        heading: "How much does a pole sign cost?",
        body:
          "Pole signs are engineered structures, so price follows height, cabinet size, the number of tenant panels, illumination, steel and footing requirements, and permitting. Rather than quote a range that won't match your site, we do it the accurate way: a site survey, then a design mockup with an itemized estimate that separates design, engineering, permit, fabrication, and crane installation — so you can see exactly where the money goes before anything is built.",
      },
    ],
    faqs: [
      { q: "How tall can a pole sign be in Houston?", a: "It depends on the jurisdiction and the property. Each city and county around Houston sets its own height and area limits for freestanding signs, and landlord or development criteria can restrict further. We confirm the limits for your exact address during the survey and design to them from the start." },
      { q: "Can you replace the faces or tenant panels on an existing pylon?", a: "Yes. If the structure is sound, refacing cabinets or swapping tenant panels is far more economical than rebuilding. We survey the existing sign, confirm the structure and wiring are serviceable, and quote the reface." },
      { q: "Do pole signs need engineering?", a: "Tall freestanding signs typically require stamped structural engineering for wind load before a permit is issued. We coordinate the licensed engineer and include the engineering in your itemized estimate." },
      { q: "Are your pole sign cabinets illuminated?", a: "Most are. We build internally illuminated cabinets with UL-listed LED lighting, and tenant panels light individually so each business reads clearly at night." },
      { q: "How long does a pole sign project take?", a: "Longer than a wall sign: engineering, permitting, footing work, and crane scheduling all add time, so most projects run several weeks to a few months depending on the jurisdiction. We give you a realistic timeline with your quote and keep you posted at each stage." },
      { q: "What warranty comes with a pole sign?", a: "Our 5-year warranty on materials and workmanship, including the LED lighting in cabinets and panels we build." },
      { q: "Who pulls the permit for a pole sign in Houston?", a: "We do. Most Houston sign permits are issued only to licensed sign contractors, and tall ground signs have extra requirements: ground signs 30 feet or taller need engineer-sealed foundation drawings and a hole inspection, and lit cabinets need an electrical permit. We prepare and submit the full package." },
      { q: "Can you add tenant panels to my pylon later?", a: "Yes. Multi-tenant pylons are built so panels can be swapped as tenants change. We fabricate replacement panels to match the existing cabinet and install them without rebuilding the structure." },
      { q: "Can you convert an old pylon sign to LED?", a: "Yes. If the cabinet and poles are sound, an LED retrofit replaces old fluorescent tubes or neon with LED modules and new power supplies. The sign gets brighter and more even, uses less power, and needs far fewer service calls." },
      { q: "What is the process for a pole sign?", a: "We call to confirm fit, survey the site for frontage, grade, and overhead power, then send a mockup and an itemized estimate covering design, engineering, permits, fabrication, and installation. After approval we handle the permits and footing work, build the sign in our Houston shop, and set it with a crane." },
      { q: "Do you build pole signs in San Antonio and Austin?", a: "Yes. We have local staff in both cities, and height limits differ by city and by road type, so we check the sign code for your exact address before we design. The sign itself is fabricated in our Houston shop." },
    ],
    process: [
      { t: "Send a photo of the site", b: "Show us the frontage and tell us what should be on the sign. We review it and call you within one business day." },
      { t: "Site survey", b: "Sightlines, setbacks, utilities, soil conditions at the footing location, and the jurisdiction's height and size limits." },
      { t: "Design mockup with your estimate", b: "The sign rendered at your site, with an itemized estimate: design, engineering, permit, fabrication, and crane installation." },
      { t: "Engineering and permits", b: "Stamped wind-load engineering when height requires it, then the permit package to the correct city or county office." },
      { t: "Fabrication and crane set", b: "Cabinets built and bench-tested lit in our Houston shop, steel set in an engineered footing, crane installation and cleanup by our own crew. 5-year warranty." },
    ],
    related: ["monument-signs", "channel-letters", "storefront-signs"],
  },

  // Added 2026-09-19 per Rameel: commercial canopies/awnings are a growth line
  // (Jamal already bids them via PlanHub; valid STATEWIDE per the bid-desk
  // rule). Fabricated IN-HOUSE (Rameel confirmed 2026-09-19, superseding the
  // earlier supplier-fab note) — in-house/built-in-Houston claims are fine here.
  "awnings-canopies": {
    slug: "awnings-canopies",
    name: "Commercial Awnings & Canopies",
    shortName: "Awnings & Canopies",
    order: 2.7,
    icon: "marker",
    img: "/portfolio/athome.jpg",
    testimonialIndex: 4,
    metaTitle: "Commercial Awnings & Canopies in Houston & All of Texas",
    metaDescription:
      "Commercial awnings and canopies for storefronts, walkways, patios, and drive-thrus. Designed, engineered, permitted, and installed anywhere in Texas, with local staff in Houston, San Antonio, and Austin.",
    h1: "Commercial Awnings & Canopies in Houston and Across Texas",
    // Card text on /services and /portfolio; the hero line below answers the search directly.
    cardText:
      "Storefront awnings, walkway and entry canopies, patio covers, and drive-thru structures. Built in our Houston shop and installed anywhere in Texas, with local staff in Houston, San Antonio, and Austin.",
    heroSubtitle:
      "Houston Sign Crafters builds commercial awnings and canopies in its Houston shop and installs them anywhere in Texas. We cover storefronts, walkways, patios, and drive-thrus.",
    answer:
      "A commercial awning or canopy shades and shelters your customers and can carry your brand on the front of the building. Houston Sign Crafters designs, builds, and installs awnings and canopies across Texas, with local staff in Houston, San Antonio, and Austin. We work on storefronts, restaurant patios, walkways between buildings, school and church entries, and drive-thru lanes. We build them in our own Houston shop, coordinate the engineering, prepare the permit package, and install them with our own crew. Send us photos of the building or the plans from your general contractor, and we'll tell you within one business day whether it's a fit.",
    sections: [
      {
        heading: "What kinds of awnings and canopies do you handle?",
        body:
          "Storefront fabric and metal awnings (with or without branding), entry and walkway canopies for schools, churches, medical buildings, and multifamily properties, restaurant patio covers, porte-cochères, and drive-thru canopies. On new construction and remodels, canopies often arrive as a line item in the architectural drawings — we work from those plans, coordinate the engineering, and fabricate and install the finished structure ourselves. On existing buildings, we start from photos and a site survey and design something that fits the façade and the code.",
      },
      {
        heading: "Can an awning carry my business name?",
        body:
          "Yes — and in many jurisdictions a branded awning counts as signage, which changes the permit path. Graphics on an awning valance or face are often the most economical way to add brand presence to a storefront, and they pair naturally with [channel letters](/services/channel-letters) above. We design the awning and any lettering together so the whole façade reads as one piece, and we permit it correctly as sign, structure, or both.",
      },
      {
        heading: "How do engineering and wind load work for canopies?",
        body:
          "A canopy is a structure before it's anything else. Wind loads vary across Texas, from Gulf Coast hurricane exposure to Hill Country storms, so frames, anchoring, and footings typically need real engineering — and most cities and counties require sealed drawings before they'll issue a structural permit. We coordinate the licensed engineer, prepare the permit package for the correct jurisdiction, and schedule inspections, the same way we run [pole sign](/services/pole-signs) projects. Our [sign permit guide](/sign-permits) covers who reviews what around Houston.",
      },
      {
        heading: "Do you serve San Antonio, Austin, and the rest of Texas?",
        body:
          "Yes. We take on awning and canopy projects anywhere in Texas, and we have local staff in San Antonio and Austin as well as Houston, so sign projects in those cities are covered too. General contractors bidding schools, retail centers, and municipal work statewide send us canopy and awning scopes regularly, and we quote them the same way: from the drawings, with engineering and permitting included.",
      },
      {
        heading: "What does a commercial awning or canopy cost?",
        body:
          "Price follows size, frame material (aluminum vs steel), covering (fabric, metal panel, polycarbonate), engineering requirements, and how the structure attaches to or stands off the building. A small branded storefront awning is a different project than a freestanding drive-thru canopy with footings. Rather than guess, we quote from your plans or a site survey: an itemized estimate that separates design, engineering, permits, materials, and installation, so you can see exactly what drives the number.",
      },
    ],
    faqs: [
      { q: "Do commercial awnings need a permit in Houston?", a: "Usually yes. A structural awning or canopy typically needs a building permit, and if it carries your business name or logo it may need a sign permit as well. The path depends on the jurisdiction — we confirm what applies to your address and handle the submittals." },
      { q: "Do you work outside the Houston area?", a: "Yes. We take on awning and canopy projects anywhere in Texas, including GC-bid work for schools, retail, and municipal facilities. We also have local staff in San Antonio and Austin for sign and awning projects there." },
      { q: "Fabric or metal — which should I choose?", a: "Fabric awnings cost less, install faster, and take branding well, but coverings need replacement over the years. Metal canopies cost more upfront and last much longer with less upkeep. We'll recommend based on your building, budget, and how long you plan to be in the space." },
      { q: "Can you replace just the fabric on an existing awning frame?", a: "Often, yes. If the frame is sound, recovering it — with or without new graphics — costs far less than a new structure. We inspect the frame first and tell you honestly whether it's worth reusing." },
      { q: "Do you work from architectural drawings for GC bids?", a: "Yes. A large share of the canopy scopes we quote come straight from general contractors' plan sets. Send the drawings and the bid date, and we'll quote the awning and canopy scope with engineering and permitting included." },
      { q: "Are your canopies engineered for hurricane-zone wind?", a: "Yes — frames, anchoring, and footings are engineered to the wind requirements of your site, with sealed drawings when the jurisdiction requires them, which for structural canopies is most of the time." },
      { q: "Do you build awnings and canopies yourselves?", a: "Yes. We fabricate commercial awnings and canopies in our own shop and install them with our own crew. We also coordinate the engineering and prepare the permit package, so one team handles the project from drawings to installation." },
      { q: "Can you combine an awning with channel letters?", a: "Yes, and it is a common storefront package. We design the awning and the lettering together so the whole facade reads as one piece, and we permit it correctly as structure, sign, or both." },
      { q: "Do you build drive-thru canopies?", a: "Yes. Drive-thru canopies and other freestanding structures need footings and sealed engineering for wind load, which we coordinate and include in the permit package before fabrication." },
      { q: "What is the process for an awning or canopy?", a: "Send photos of the building or the plans from your general contractor. We review and respond within one business day, survey the site or take off the scope from the drawings, then send a rendered design with an itemized estimate. After approval we handle engineering and permits, build, and install." },
      { q: "Is there a warranty on awnings and canopies?", a: "Our 5-year warranty applies to the signs we build. Warranty terms for awning and canopy structures depend on the materials and covering, and we spell them out in writing with your estimate before you approve anything." },
    ],
    process: [
      { t: "Send photos or plans", b: "Snap the storefront, or send the architectural drawings if this is a bid. We review and respond within one business day." },
      { t: "Site survey or plan takeoff", b: "Measurements and attachment conditions on site, or a scope takeoff straight from the GC's plan set." },
      { t: "Design and itemized estimate", b: "The awning or canopy rendered on your building, with an estimate that separates design, engineering, permits, materials, and installation." },
      { t: "Engineering and permits", b: "Sealed structural drawings where required, then the permit package to the correct city or county office." },
      { t: "Fabrication and installation", b: "Built in our Houston shop, installed, inspected, and closed out with the permitting authority." },
    ],
    related: ["channel-letters", "pole-signs", "storefront-signs"],
  },

  "vehicle-wraps": {
    slug: "vehicle-wraps",
    name: "Vehicle Wraps",
    shortName: "Vehicle Wraps",
    order: 3,
    icon: "bolt",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=75",
    testimonialIndex: 1,
    metaTitle: "Vehicle Wraps in Houston, TX",
    metaDescription:
      "Custom vehicle wraps in Houston, TX for cars, trucks, vans, and fleets. Design, premium vinyl, professional installation. Free quote in one business day.",
    h1: "Vehicle Wraps in Houston, TX",
    heroSubtitle:
      "Turn your car, truck, or fleet into a moving billboard, designed and installed by Houston pros.",
    answer:
      "A vehicle wrap is printed vinyl laid over your car, van, truck, or whole fleet to turn it into rolling advertising. It's about the cheapest advertising there is per set of eyes: one wrapped van gets seen by thousands of Houston drivers a day. It also protects your factory paint, peeling off clean when you're done. We design it, print on premium cast vinyl, and install it tight with no bubbles or lifting. Full wraps, partial wraps, or simple lettering. Quoted in one business day.",
    sections: [
      {
        heading: "What is a vehicle wrap?",
        body:
          "A vehicle wrap is large-format vinyl graphics printed with your design and applied directly to a vehicle's body panels. Options range from full wraps that cover the entire vehicle, to partial wraps that cover key panels, to cut-vinyl lettering and logos for a clean, budget-friendly look. Premium cast vinyl with a protective laminate holds up to Houston sun and washing for years.",
      },
      {
        heading: "How does the wrap process work?",
        body:
          "We design on a template of your exact make and model, so you approve the real layout instead of a loose sketch. Graphics print on premium cast vinyl and get a protective laminate before they ever touch the vehicle. Install happens panel by panel: surfaces cleaned and prepped, vinyl laid and worked flat, edges sealed. Most single vehicles are done in one to three days, and fleet installs are scheduled in rotation so you never lose every truck at once.",
      },
      {
        heading: "How much does a vehicle wrap cost?",
        body:
          "Cost depends on vehicle size, how much of the vehicle is covered, and design complexity. A compact car with a partial wrap costs far less than a full box-truck wrap. Fleets get per-unit pricing. We provide a written quote within one business day once we know your vehicle make/model and the coverage you want. Our published wrap ranges are on the [Houston sign pricing page](/pricing).",
      },
      {
        heading: "Will a wrap damage my paint?",
        body:
          "No. When installed and removed correctly on factory paint in good condition, quality wrap vinyl protects the surface underneath and comes off cleanly. It actually shields your original paint from UV and minor abrasion during the years it's on the vehicle.",
      },
      {
        heading: "How long do vehicle wraps last?",
        body:
          "A professionally installed wrap with premium cast vinyl and laminate typically lasts five to seven years, depending on sun exposure and care. We use materials rated for the Texas climate and back our installation workmanship.",
      },
    ],
    faqs: [
      { q: "Do you wrap entire fleets?", a: "Yes. We handle single vehicles and multi-vehicle fleets with consistent branding and scheduled installs to minimize downtime." },
      { q: "Can I wrap just part of my vehicle?", a: "Absolutely. Partial wraps and cut-vinyl lettering are popular, lower-cost ways to brand a vehicle while still standing out." },
      { q: "How long does installation take?", a: "Most single-vehicle wraps are installed in one to three days depending on size and coverage. We confirm timing with your quote." },
      { q: "How do I care for my wrap?", a: "Hand washing or brushless washes are best. We provide care instructions so your wrap stays vibrant for its full lifespan." },
      { q: "Do vehicle wraps need a permit?", a: "No. Vehicle wraps aren't regulated like building signs, so there is no sign permit to pull. That makes a wrap one of the fastest ways to get your brand in front of Houston traffic." },
      { q: "How much does a vehicle wrap cost in Houston?", a: "Wraps run about $200 for simple lettering up to $10,000 for a full wrap on a large vehicle. Coverage, vehicle size, and design complexity set the price, and we quote within one business day." },
    ],
    process: [
      { t: "Tell us the vehicle and coverage", b: "Make, model, and whether you want lettering, a partial, or a full wrap. Quote in one business day." },
      { t: "Design proof on your template", b: "You approve the layout on a template of your exact vehicle, not a generic mockup." },
      { t: "Print and laminate", b: "Premium cast vinyl with a protective laminate, rated for Texas sun." },
      { t: "Panel-by-panel install", b: "Cleaned, laid, and sealed in our shop. Most single vehicles take one to three days." },
      { t: "Care instructions included", b: "We hand you simple wash guidance so the wrap stays sharp for its full lifespan." },
    ],
    related: ["custom-banners", "channel-letters", "wall-graphics"],
  },

  "wall-graphics": {
    slug: "wall-graphics",
    name: "Wall Graphics & Murals",
    shortName: "Wall Graphics",
    order: 4,
    icon: "pencil",
    img: "/portfolio/emporium.jpg",
    portfolioIds: ["emporium-games", "vasquitas-ice-cream", "meerut-bbq-house"],
    testimonialIndex: 3,
    metaTitle: "Wall Graphics & Murals in Houston, TX",
    metaDescription:
      "Custom wall graphics, murals, and window graphics in Houston, TX. Branded interiors, logo walls, storefront windows. Free quote in one business day.",
    h1: "Wall Graphics & Murals in Houston, TX",
    heroSubtitle:
      "Branded interiors, logo walls, and window graphics that turn blank space into marketing.",
    answer:
      "Wall graphics are large printed or cut vinyl applied to interior or exterior walls, windows, and floors to brand a space: a logo wall in the lobby, big graphics in a gym or office, product displays in retail, promos on a storefront window. They go up fast, cost a fraction of a painted mural, and peel off without repainting when you want a change. We design and install interior and exterior graphics, murals, and window film across Houston, and get a quote back to you in one business day.",
    sections: [
      {
        heading: "What are wall graphics?",
        body:
          "Wall graphics are adhesive vinyl prints or cut-vinyl designs applied directly to a surface: drywall, brick, glass, or floors. They range from a single cut-vinyl logo behind a reception desk to full-wall printed murals and environmental graphics that wrap an entire room. Specialty films let you frost windows, create privacy, or print on textured surfaces. The full-storefront window graphics we printed for [Emporium Games and Vasquitas Ice Cream](/portfolio) show what a finished install looks like.",
      },
      {
        heading: "Where do businesses use wall and window graphics?",
        body:
          "Common uses include reception logo walls, conference-room and breakroom branding, retail and restaurant feature walls, gym and studio motivational graphics, wayfinding, and storefront window promotions or frosted privacy film. They're a fast, affordable way to make a space feel finished and on-brand.",
      },
      {
        heading: "Can wall graphics be removed without damage?",
        body:
          "Most interior wall graphics use removable vinyl that comes off cleanly without damaging paint when removed properly. This makes them ideal for leased spaces, seasonal promotions, and anything you'll update over time. For permanent installs we use longer-life materials.",
      },
      {
        heading: "Do you design the artwork?",
        body:
          "Yes. Our in-house design team creates the artwork or adapts your existing brand assets, then shows you a mockup on a photo of your actual wall or window before we print. You approve the look before anything is produced.",
      },
    ],
    faqs: [
      { q: "Can you print large murals in one piece?", a: "We print in panels sized to your wall and install them seamlessly, so even room-sized murals look like a single continuous graphic." },
      { q: "Do you do frosted or privacy window film?", a: "Yes. We install frosted, etched-look, and printed window films for privacy, branding, and storefront promotions." },
      { q: "How long do interior graphics last?", a: "Interior graphics typically last for years; exterior graphics use weather-rated, laminated materials for outdoor durability." },
      { q: "Can you match my brand colors and fonts?", a: "Yes. We work from your brand guidelines or existing logo files and color-match to your standards." },
      { q: "Do window graphics need a sign permit in Houston?", a: "Sometimes. Some jurisdictions count window coverage toward your total allowed sign area, and landlords often have their own rules. We check your local code and lease criteria before we print, so nothing has to come down later." },
      { q: "How much do wall graphics cost?", a: "Most wall graphic and mural projects run $1,000 to $15,000 depending on wall size, material, and surface. Small cut-vinyl logos cost less. Send your wall dimensions and we quote within one business day." },
    ],
    process: [
      { t: "Send a photo and rough dimensions", b: "A phone photo of the wall or window is enough. We review it and call you within one business day." },
      { t: "Measure and check the surface", b: "Exact measurements and a surface check, on site when the project calls for it." },
      { t: "Mockup on your actual wall, with the estimate", b: "You see the design on a photo of your real space and approve it before we print." },
      { t: "Printed in panels", b: "Sized to your wall so even room-scale murals install as one continuous graphic." },
      { t: "Prepped and installed", b: "Surface cleaned, vinyl applied smooth and bubble-free by our own installers." },
    ],
    related: ["channel-letters", "custom-banners", "monument-signs"],
  },

  "interior-signs": {
    slug: "interior-signs",
    name: "Interior Signs",
    shortName: "Interior Signs",
    order: 5,
    icon: "pencil",
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=75",
    testimonialIndex: 4,
    metaTitle: "Lobby & Interior Office Signs in Houston, TX",
    metaDescription:
      "Custom interior signs in Houston, TX: lobby logo signs, office signage, ADA and wayfinding. In-house design and installation. Free 1-day quote.",
    h1: "Lobby & Interior Signs in Houston, TX",
    heroSubtitle:
      "Lobby logo signs, office and suite signage, ADA and wayfinding. A polished, on-brand interior.",
    answer:
      "Interior signs are everything inside your space: the reception logo wall, dimensional letters, acrylic and metal wall signs, suite and office signs, ADA room signs, wayfinding, hours on the door. They make a space feel finished and tell people they're in the right place. We design, build, and install the whole interior package for offices, medical and dental practices, retail, restaurants, and gyms, color-matched to your brand and mounted clean. Quote's back in a business day.",
    sections: [
      {
        heading: "What are interior signs?",
        body:
          "Interior signs cover everything inside your building: a reception logo sign behind the front desk, dimensional or acrylic lobby signs, office and suite identification, ADA-compliant braille room signs, directional wayfinding, conference-room and breakroom signs, and storefront hours or open/closed decals. They range from a single statement logo wall to a full set of coordinated signage throughout a space.",
      },
      {
        heading: "Do you make ADA-compliant signs?",
        body:
          "Yes. We produce ADA-compliant room and wayfinding signs with the required raised characters, braille, and contrast, important for permanent rooms and spaces in commercial buildings. We make sure restroom, exit, suite, and room signs meet accessibility requirements while still matching your brand.",
      },
      {
        heading: "What materials do interior signs use?",
        body:
          "Common choices include brushed or painted acrylic, dimensional PVC or metal letters, frosted and printed acrylic panels, and vinyl graphics. We match finishes and colors to your brand and your space. A law office, a medical lobby, and a fitness studio each call for a different look, and we'll recommend what fits. Typical interior packages run $200 to $10,000 and up, with full ranges on our [pricing page](/pricing).",
      },
      {
        heading: "Can you brand our whole office?",
        body:
          "Absolutely. Many clients start with a reception logo sign and add suite signs, wayfinding, conference-room names, and wall graphics for a cohesive, branded interior. We can design the full package so everything coordinates, and install it on your schedule with minimal disruption.",
      },
      {
        heading: "What kinds of lobby signs do Houston offices choose?",
        body:
          "Most lobby signs are one of four builds. Flat-cut acrylic letters mount straight to the wall and suit a clean, modern office. Dimensional metal letters, brushed or painted, add depth and look at home in a law firm or a corporate reception area. An acrylic panel on standoffs carries a full-color logo and works well on glass or textured walls. A lit logo sign, halo-lit or face-lit, makes the wall behind the front desk the first thing a visitor sees. We show you the options on a photo of your own wall, so you can compare them before anything is built.",
      },
      {
        heading: "Lit or non-lit: which lobby sign fits your wall?",
        body:
          "Non-lit letters cost less and need nothing behind the wall. They suit most offices with good lobby lighting. A lit sign needs a power source behind or near the wall, so we check for one at the site survey. If there is no power, we tell you what it takes to add it, or we design a non-lit sign that still stands out. Halo-lit letters glow softly against the wall and look best on a matte surface. Polished stone or glass behind the letters can reflect the LEDs, and we plan for that in the mockup.",
      },
      {
        heading: "How does a lobby sign project work in a leased office?",
        body:
          "Most office buildings have rules for tenant signs, and the property manager has to approve the design. We help with landlord approvals. We read the building's sign criteria, design inside its size and finish limits, and prepare the drawing the manager needs. After approval, the sign is built in our Houston shop. We schedule the install around your business hours, and it usually takes about one day.",
      },
      {
        heading: "Do you make wayfinding signs?",
        body:
          "Yes. Wayfinding signs point visitors to suites, elevators, restrooms, and exits. We plan the set from your floor plan, so each sign sits where a visitor has to choose a direction. The signs share one look with your lobby sign: the same colors, type, and finish. Signs that identify permanent rooms follow ADA rules for raised characters, braille, and contrast.",
      },
      {
        heading: "Can you sign a whole building, inside and out?",
        body:
          "Yes. Contractors, developers, and property managers often want one company for the full sign package. That means the sign at the street, the letters on the building, the lobby sign, and the room signs inside. We design them together so the colors, type, and finishes match, and you deal with one team and one schedule. Start outside with [channel letter signs](/services/channel-letters) or a [monument sign](/services/monument-signs), then carry the same look indoors. See how we work with [property managers](/property-managers) and [general contractors](/general-contractors). When a sign needs service later, we handle [sign repair](/services/sign-repair) too.",
      },
    ],
    faqs: [
      { q: "Do you make lobby and reception logo signs?", a: "Yes. Dimensional letters, acrylic standoff signs, and backlit logo signs for reception and lobby walls are some of our most popular interior pieces." },
      { q: "Are your room signs ADA-compliant?", a: "Yes. We produce ADA-compliant signage with raised characters, braille, and proper contrast for restrooms, suites, and permanent rooms." },
      { q: "Can interior signs match our brand exactly?", a: "Yes. We color-match to your brand standards and show you a mockup before fabrication." },
      { q: "Do you install, or just fabricate?", a: "Both. We design, fabricate, and install interior signage, and can coordinate a full-office rollout on your schedule." },
      { q: "Do interior signs need a City permit?", a: "Usually not. Interior signage generally doesn't require a City of Houston sign permit. ADA rules still apply to room and wayfinding signs, and we build those to code." },
      { q: "Can you install without disrupting our office?", a: "Yes. We schedule interior installs around your business hours and keep the work clean and contained, so your team barely notices until the signs are up." },
      { q: "How much do lobby signs cost?", a: "Interior and lobby signs run about $200 to $10,000 and up. Simple non-lit acrylic or metal letters sit at the low end, and large illuminated dimensional logo signs sit at the top. Size, material, and lighting drive the price, and your estimate itemizes each part." },
      { q: "Can my lobby logo sign be illuminated?", a: "Yes. We make both lit and non-lit acrylic and metal logo signs for lobbies and reception walls. Lit versions use LED modules and need a power source behind the wall, which we plan for at the site survey." },
      { q: "How long does a lobby sign take to install?", a: "Installation is usually about one day. The sign is fabricated in our Houston shop ahead of time, and we can schedule the install after hours so your office is not disrupted." },
      { q: "Do I get a mockup of the lobby sign?", a: "Yes. After the site survey we render the sign on a photo of your wall, sized to the space, and send it with an itemized estimate within one business day." },
    ],
    process: [
      { t: "Share your space and brand files", b: "Photos of the walls, your logo, and what each room needs. We review it and call you within one business day." },
      { t: "Walkthrough and measurements", b: "We survey the space and measure each location, room by room where needed." },
      { t: "Mockup and spec sheet with your estimate", b: "Each piece on a photo of your actual space, with materials, finishes, and an itemized estimate." },
      { t: "ADA check and fabrication", b: "Room and wayfinding signs get the required raised characters, braille, and contrast, then everything is built and color-matched in our Houston shop." },
      { t: "Clean install on your schedule", b: "Mounted level and sequenced around your business hours, from one sign to a full building." },
    ],
    related: ["wall-graphics", "channel-letters", "monument-signs"],
  },

  // Added 2026-09-19 per Rameel: repairs, refurbs, and improvements are a
  // named content priority — dark letters, storm damage, refacing, and LED
  // retrofits bring exterior-sign owners in the door.
  "sign-repair": {
    slug: "sign-repair",
    name: "Sign Repair & Refurbishment",
    shortName: "Sign Repair",
    order: 5.5,
    icon: "bolt",
    img: "/portfolio/clearlake.jpg",
    testimonialIndex: 0,
    metaTitle: "Sign Repair & Refurbishment in Houston, TX",
    metaDescription:
      "Sign repair in Houston, TX: dark channel letters, storm damage, cracked faces, LED retrofits, and full refurbishment — even for signs we didn't build.",
    h1: "Sign Repair & Refurbishment in Houston, TX",
    // Card text on /services and /portfolio; the hero line below answers the search directly.
    cardText:
      "Dark letters, cracked faces, storm damage, tired cabinets: we diagnose, repair, and refurbish commercial signs across Houston, including signs we didn't build.",
    heroSubtitle:
      "Houston Sign Crafters repairs and refurbishes business signs across Houston, including signs other companies built. We fix dark letters, cracked faces, and storm damage.",
    answer:
      "Houston Sign Crafters repairs commercial signs across the Houston area, including signs we didn't build. We fix channel letters with dead sections, cabinets with failed lighting, cracked or faded faces, storm and wind damage, and rusted or peeling structures. We also convert older signs to LED. Repair is usually cheaper than replacement when the structure is sound and only one part has failed. You don't need to know what's wrong. We find the problem on site, then give you an itemized quote that says what failed and what it costs to fix. We hold Texas Electrical Sign Contractor license #19244.",
    // Depth blocks (2026-11-25): photos per option, published prices, specs from our
    // permit drawings, named jobs, buyer types and verified city rules. Facts only;
    // sources are the permit drawings, data/pricing.js and app/sign-permits.
    rules: {
      "heading": "Common sign problems and how we fix them",
      "columns": [
        "What you see",
        "Usual cause",
        "Usual fix"
      ],
      "rows": [
        [
          "Letters or whole sections are dark",
          "A failed power supply or failed LED modules.",
          "We test the letter, then replace the failed part with the same UL-listed components we use in new signs."
        ],
        [
          "Flickering or dim light",
          "Aging transformers, ballasts, or neon in an older sign.",
          "An LED retrofit, which replaces the old lighting inside the sign you already have."
        ],
        [
          "A cracked or missing face",
          "Wind, impact, or age.",
          "A new acrylic face cut to match the original."
        ],
        [
          "Faded or peeling graphics",
          "Years of sun.",
          "A reface with new vinyl or a new face, and repainting where needed."
        ],
        [
          "Water inside after a storm",
          "Failed seals around the face or the wall penetrations.",
          "We open the sign, dry it, replace damaged parts, and reseal it."
        ],
        [
          "The sign trips a breaker",
          "An electrical fault in the sign or its feed.",
          "We trace the fault and repair the wiring."
        ]
      ],
      "note": "We diagnose on site before quoting, so the estimate lists what actually failed. We work on signs other companies built."
    },
    sections: [
      {
        heading: "What sign problems do you repair?",
        body:
          "The most common calls: [channel letter signs](/services/channel-letters) with letters or whole sections gone dark, flickering or dim lighting, cracked or fallen acrylic faces, water intrusion after a storm, cabinets damaged by wind or vehicles, and electrical faults that trip breakers. On older signs the usual culprit is the lighting system itself — failing transformers, ballasts, or aging neon. We open the sign, find the actual fault rather than guessing, and repair it with the same UL-listed components we use in our new builds.",
      },
      {
        heading: "Is an LED retrofit worth it for an older sign?",
        body:
          "Often, yes. If your channel letters or cabinet still run on fluorescent lamps, neon, or old transformers, a retrofit replaces the internals with modern LED modules and low-voltage power supplies while keeping the sign you already own. The result is brighter, more even lighting, lower power usage, and far fewer service calls — dead transformers are one of the most common reasons Houston signs go dark. We'll tell you honestly whether your sign is a good retrofit candidate or whether the money is better spent elsewhere.",
      },
      {
        heading: "Can you reface a sign instead of replacing it?",
        body:
          "If the structure is sound, refacing is the economical way to rebrand or refresh: new faces in a cabinet, new panels on a [monument](/services/monument-signs) or [pylon](/services/pole-signs), or repainted returns and trim on channel letters. Rebranding after a purchase or franchise change usually doesn't require rebuilding the sign — and swapping the copy on an already-permitted sign generally doesn't trigger a new sign permit, though electrical or structural changes do. We check the permit question for your specific case before work starts.",
      },
      {
        heading: "What does refurbishment include?",
        body:
          "A refurbishment brings a structurally sound sign back to presentable: rust treated and repainted, faded faces replaced, lighting upgraded, sealed against water, and hardware replaced where corrosion has taken hold. For property managers, refurbishing a center's monument or pylon is dramatically cheaper than replacement and avoids the full permitting cycle a new structure requires. We survey the sign, photograph what we find, and quote repair and replacement side by side so you can compare honestly.",
      },
      {
        heading: "Do you repair signs you didn't build?",
        body:
          "Yes — a large share of our repair work is on signs installed by other companies. We diagnose on site, tell you what failed and why, and give you an itemized quote before any work happens. If the sign is beyond sensible repair, we'll say so plainly and show you what a replacement would look like with a [free design mockup](/free-mockup).",
      },
    ],
    faqs: [
      { q: "My sign is partially dark. What's usually wrong?", a: "On LED signs, a failed power supply or a bad module section. On older signs, dead transformers, ballasts, or aging neon. We open the sign and test rather than guess, then quote the actual fix." },
      { q: "Do you repair signs that another company built?", a: "Yes. Most repair calls we take are for signs we didn't build. We diagnose on site and give you an itemized quote before any work starts." },
      { q: "Does a sign repair need a permit?", a: "Routine repairs and like-for-like face changes on an already-permitted sign generally don't require a new permit. Converting to electronic messaging, or structural and electrical changes, do. We confirm what applies to your sign before work begins." },
      { q: "Can you fix storm or wind damage?", a: "Yes. We repair wind-damaged cabinets, replace broken faces, and reseal against water intrusion. If the damage is structural, we assess whether the sign can be repaired safely or needs engineering review." },
      { q: "Should I repair my sign or replace it?", a: "If the structure and cabinet are sound, repair or refurbishment is usually the better value. If the sign is failing structurally or no longer fits your brand, replacement can be smarter. We quote it straight and show you both options when it's a close call." },
      { q: "Do you use the same parts as your new signs?", a: "Yes. Repairs and retrofits use the same UL-listed LED modules, power supplies, and materials we build new signs with in our Houston shop." },
      { q: "How much does a sign repair cost?", a: "It depends on what failed, so we do not guess. We diagnose on site, then send an itemized quote that says exactly what failed and what fixing it costs. When replacement is a close call, we quote both side by side." },
      { q: "Can you convert an old neon or fluorescent sign to LED?", a: "Yes. An LED retrofit replaces the neon tubes or fluorescent lamps and old transformers with LED modules and low-voltage power supplies, while keeping the sign you already own. It is brighter, more even, uses less power, and needs far fewer service calls." },
      { q: "Can you reface my sign for a rebrand?", a: "Yes. If the structure is sound, we fabricate new faces for a cabinet, new panels for a monument or pylon, or repaint channel letter returns. Swapping the copy on an already-permitted sign generally does not trigger a new sign permit, though electrical or structural changes do. We check before work starts." },
      { q: "Do you repair signs in San Antonio and Austin?", a: "Yes. We have local staff in both cities who handle on-site diagnosis and repairs, and replacement faces and parts are fabricated in our Houston shop." },
      { q: "Do you repair monument and pylon sign panels?", a: "Yes. Panel swaps, refaces, and lighting retrofits on multi-tenant monuments and pylons are core work for us, including signs we did not build. Send the property address and a photo of the sign and we will quote it." },
    ],
    process: [
      { t: "Tell us what's wrong", b: "Send a photo of the sign and describe what you're seeing — dark sections, damage, fading. We review it and call you within one business day." },
      { t: "On-site diagnosis", b: "We inspect the sign, test the lighting and electrical, and photograph what we find." },
      { t: "Itemized repair quote", b: "Exactly what failed, what fixing it costs, and — when it's a close call — what replacement would cost, side by side." },
      { t: "Repair or refurbish", b: "Repairs use the same UL-listed components as our new builds. Permits pulled if the scope requires them." },
      { t: "Back on and checked at night", b: "We verify the sign lit after dark, sealed and finished, before we call it done." },
    ],
    related: ["channel-letters", "monument-signs", "pole-signs"],
  },

  "custom-banners": {
    slug: "custom-banners",
    name: "Custom Banners",
    shortName: "Banners",
    order: 6,
    icon: "bolt",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=75",
    testimonialIndex: 5,
    metaTitle: "Custom Banners in Houston, TX",
    metaDescription:
      "Custom vinyl banners in Houston, TX for events, grand openings, and promotions. Durable printing, fast turnaround, rush options. Free 1-day quote.",
    h1: "Custom Banners in Houston, TX",
    heroSubtitle:
      "Durable, vivid banners for grand openings, events, and promotions, with rush options when you're on a deadline.",
    answer:
      "Banners are the fastest, cheapest way to get a big message up: grand openings, events, sales, construction sites, seasonal promos, indoors or out. We print full-color on heavy 13oz+ vinyl (or mesh for windy spots), then hem and grommet them so they're ready to hang. On a deadline? Tell us the date. Banners are one of our quickest jobs and we run rush when we can. Most are quoted the same or next business day.",
    sections: [
      {
        heading: "What kinds of banners do you print?",
        body:
          "We print vinyl banners, mesh banners for windy or fenced areas, retractable banner stands for trade shows and lobbies, pole banners, and step-and-repeat backdrops for events. Sizes range from small indoor signs to large building banners, all in full color.",
      },
      {
        heading: "How fast can I get a banner in Houston?",
        body:
          "Banners are one of our fastest products. When you're up against a grand opening, sale, or event date, tell us your deadline. We offer rush production and will tell you honestly what's achievable. Most standard banners are quoted within one business day, and published ranges are on our [pricing page](/pricing).",
      },
      {
        heading: "Are your banners durable outdoors?",
        body:
          "Yes. Outdoor banners are printed on heavy 13oz+ vinyl (or mesh for high-wind locations) with UV-stable inks, then hemmed and grommeted so they hold up to Houston sun, rain, and wind for the life of your promotion.",
      },
      {
        heading: "Can you design the banner for me?",
        body:
          "Yes. Our designers lay out your banner for maximum readability from a distance, using your logo and brand colors, and send a proof for approval before printing. Big, clear, and legible, not cluttered.",
      },
    ],
    faqs: [
      { q: "What's the largest banner you can make?", a: "We produce everything from small indoor banners to large building-side banners, printing in seamed panels for oversized jobs." },
      { q: "Do banners come ready to hang?", a: "Yes. Standard banners include reinforced hems and grommets. We can also add pole pockets or wind slits on request." },
      { q: "Can you do trade-show retractable banners?", a: "Yes. We make retractable banner stands and step-and-repeat backdrops that set up in seconds and travel easily." },
      { q: "Do you offer rush printing?", a: "We do. Share your deadline up front and we'll confirm whether rush production can meet it." },
      { q: "How much does a custom banner cost?", a: "Banners run about $30 to $1,000 depending on size and material. Hems and grommets are included, not extras, and most banners are quoted the same or next business day." },
      { q: "What artwork do I need to send?", a: "A logo file and your wording are enough. Our designers lay the banner out for distance readability and send a proof before anything prints. No print-ready file required." },
    ],
    process: [
      { t: "Tell us size, wording, and deadline", b: "That's all we need. Most banners are quoted the same or next business day." },
      { t: "Proof for approval", b: "Our designers lay it out big and legible, and you sign off before it prints." },
      { t: "Print, hem, grommet", b: "Heavy 13oz+ vinyl or mesh with UV-stable inks, finished and reinforced." },
      { t: "Ready to hang", b: "Grommets in place, pole pockets or wind slits added on request." },
    ],
    related: ["vehicle-wraps", "wall-graphics", "storefront-signs"],
  },
};

export function getAllServices() {
  return Object.values(SERVICES).sort((a, b) => a.order - b.order);
}

export function getService(slug) {
  return SERVICES[slug] || null;
}

export function getServiceSlugs() {
  return Object.keys(SERVICES);
}

export default SERVICES;
