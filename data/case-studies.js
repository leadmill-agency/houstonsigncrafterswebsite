// Job pages (/portfolio/[slug]). One entry per completed job, keyed by the
// job's id in data/portfolio.js.
//
// Where the facts come from: the permit drawing we prepared for that job
// (Signs/Permits/, read 2026-11-30). Every size, material and electrical note
// below was checked against the drawing text by script before it went in.
// `story` paragraphs come from the job's Quo call and text history, read the
// same day. How this file was built, and which jobs were left out and why:
// HSC/_project/JOB-PAGES-2026-11-30.md.
//   - `made` overrides the "who built it" sentence. Cabinet and lightbox jobs
//     use a neutral one until the owner confirms where those are built.
//   - `permit` is one sentence naming the permitting authority, only where the
//     job's own paperwork names it.
// Rules:
//   - Facts only. If the drawing does not say it, it is not here.
//   - No people's names, phone numbers, permit numbers or prices.
//   - `summary` is the lead paragraph and the meta description. Write it by
//     hand, per job; never paste a template sentence across jobs.
//   - `story` is optional and comes from the job's own call and text history.
//     Logistics only (dates, approvals, deadlines). Nothing private.
//   - `service` is the slug of the service page this kind of sign belongs to.

const CASES = {
  "1929-po-boy-kitchen": {
    "service": "channel-letters",
    "drawn": "May 2026",
    "summary": "1929 Po-Boy Kitchen in Webster has two matching sets of front-lit channel letters, one on each face of the building. Each set is 21.03 feet wide and 4.9 feet tall, 103.04 square feet, on a wireway painted to match the wall.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters with a tagline panel underneath"
      ],
      [
        "Number of signs",
        "Two, one on each elevation"
      ],
      [
        "Size of each sign",
        "21.03 ft wide by 4.9 ft tall"
      ],
      [
        "Area of each sign",
        "103.04 square feet"
      ],
      [
        "Tallest letters",
        "The 1929 numerals, 3.06 ft"
      ],
      [
        "Mounting",
        "Wireway, painted to match the facade"
      ],
      [
        "Location",
        "Webster, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway",
        "Painted to match the facade colour"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Webster.",
    "story": [
      "The first call came on 20 April 2026 and mockups went out two days later. The design started from the owner's own sketch, and we added a fleur-de-lis at his request.",
      "The sign permit was approved on 22 May 2026. The new signs replaced the previous restaurant's signs on the same building, and taking the old ones down was part of the job.",
      "The sign was ready before the restaurant was. Temporary banners went up while the build-out finished, and the first storefront sign was installed on 21 August 2026."
    ]
  },
  "ad-turnkey-motorsport": {
    "service": "channel-letters",
    "drawn": "May 2026",
    "summary": "A&D Promotions and Turn-Key Motorsport share a building in Cypress, and each has its own set of front-lit channel letters on a wireway. The A&D sign is 8 feet by 5.17 feet (41.36 square feet) and the Turn-Key sign is 9 feet by 3.9 feet (35.1 square feet).",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters"
      ],
      [
        "Number of signs",
        "Three sets of letters and one roadside panel"
      ],
      [
        "Mounting",
        "Wireways, painted to match the facade"
      ],
      [
        "Lighting",
        "White LEDs"
      ],
      [
        "Location",
        "Cypress, TX"
      ]
    ],
    "signs": [
      [
        "A&D Promotions and Events",
        "Front-lit channel letters",
        "8 ft by 5.17 ft",
        "41.36 sq ft"
      ],
      [
        "Turn-Key Motorsport",
        "Front-lit channel letters",
        "9 ft by 3.9 ft",
        "35.1 sq ft"
      ],
      [
        "Auto Repair",
        "Front-lit channel letters",
        "6.69 ft by 4.49 ft",
        "30.03 sq ft"
      ],
      [
        "Roadside panel",
        "Panel sign on two posts",
        "8 ft by 4 ft",
        "32 sq ft"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway finish",
        "Painted to match the facade colour"
      ],
      [
        "Wireway, A&D sign",
        "79.2 in wide by 6 in high"
      ],
      [
        "Wireways, Turn-Key sign",
        "108.84 in wide by 6 in high, and 104.16 in wide by 4 in high"
      ],
      [
        "Wireways, AUTO REPAIR sign",
        "55.2 in wide by 6 in high, and 77.04 in wide by 6 in high"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "story": [
      "We met the owner at the building on 6 May 2026. The design went out on 15 May and was approved the same day.",
      "The permit was approved on 1 June and the sign was ready ten days later. We installed it on 18 June, about six weeks after the first visit."
    ]
  },
  "ad-wright-law-firm": {
    "service": "channel-letters",
    "drawn": "September 2026",
    "summary": "AD Wright Law Firm in Houston has the same lockup on two sides of the building, cut from 3/16-inch black DiBond and not lit. The front sign is 43.63 square feet and the larger side sign is 67.42 square feet.",
    "facts": [
      [
        "Sign type",
        "Non-lit flat-cut letters"
      ],
      [
        "Material",
        "3/16-inch black DiBond"
      ],
      [
        "Number of signs",
        "Two, on two elevations"
      ],
      [
        "Mounting",
        "Flush to the wall"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "signs": [
      [
        "Sign A, front",
        "Non-lit flat-cut letters",
        "206 in by 30.5 in",
        "43.63 sq ft"
      ],
      [
        "Sign B, side",
        "Non-lit flat-cut letters",
        "255.5 in by 38 in",
        "67.42 sq ft"
      ]
    ],
    "specs": [
      [
        "Letter material",
        "3/16-inch black DiBond"
      ],
      [
        "Lighting",
        "None. The letters are not lit."
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "alabama-furniture": {
    "service": "channel-letters",
    "drawn": "May 2026",
    "summary": "Alabama Furniture in Houston has one line of non-lit flat-cut letters across the front of the showroom. The permit application gives the sign as 40 feet wide and 3 feet tall.",
    "facts": [
      [
        "Sign type",
        "Non-lit flat-cut letters"
      ],
      [
        "Overall size",
        "40 ft wide by 3 ft tall"
      ],
      [
        "Mounting",
        "Flush to the wall"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "atrium-properties": {
    "service": "channel-letters",
    "drawn": "June 2026",
    "summary": "Atrium Properties in Houston has a monogram and a line of letters cut from 3/16-inch matte black Dibond and stuck directly to the existing brick wall. The sign is 208 inches wide and 103 inches tall overall, and it is not lit.",
    "facts": [
      [
        "Sign type",
        "Non-lit flat-cut letters and logo"
      ],
      [
        "Overall size",
        "208 in wide by 103 in tall"
      ],
      [
        "Letter height",
        "12 in"
      ],
      [
        "Logo height",
        "79.5 in"
      ],
      [
        "Mounting",
        "Stuck directly to the brick wall"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Material",
        "3/16-inch Dibond"
      ],
      [
        "Colour",
        "Matte black, with gray vinyl on the logo"
      ],
      [
        "Lighting",
        "None. The sign is not lit."
      ],
      [
        "Wall",
        "Existing brick"
      ]
    ],
    "permit": "The permit for this job went through Harris County.",
    "story": [
      "We installed the sign on 26 June 2026. A large tree by the entrance blocked the first truck. Cutting the tree back would have changed the look of the entrance, so we came back the next morning at 6am with a different truck and finished by late morning.",
      "The entrance was coned off and stayed open to people on foot during the install."
    ]
  },
  "big-bottle-liquor": {
    "service": "channel-letters",
    "drawn": "April 2026",
    "summary": "Big Bottle Liquor Store in Katy has its bottle logo and front-lit channel letters mounted on a 3-inch silhouette backer panel. The sign is 15.12 feet wide and 3.69 feet tall, 55.79 square feet, with dark bronze returns and 3000K LEDs.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and logo on a backer panel"
      ],
      [
        "Overall size",
        "15.12 ft wide by 3.69 ft tall"
      ],
      [
        "Sign area",
        "55.79 square feet"
      ],
      [
        "Letter height",
        "1.12 ft for BIG BOTTLE and 1.7 ft for LIQUOR STORE"
      ],
      [
        "Mounting",
        "Silhouette backer panel"
      ],
      [
        "Location",
        "Katy, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white acrylic"
      ],
      [
        "Returns",
        ".040 aluminum painted Matthews 41313SP Dark Bronze"
      ],
      [
        "Letter depth",
        "4 in"
      ],
      [
        "Backs",
        "3/16 in clear acrylic"
      ],
      [
        "LED colour temperature",
        "3000K bright white LEDs"
      ],
      [
        "Backer",
        "Silhouette backer panel, 3 in"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "bridge-3": {
    "service": "channel-letters",
    "drawn": "April 2026",
    "summary": "Bridge 3 in Cypress has front-lit channel letters with a logo above and a tagline panel below, on a wireway painted to match the wall. The sign is 9 feet wide and 59.5 inches tall, 44.62 square feet, with 23.5-inch letters.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters with a logo and a tagline panel"
      ],
      [
        "Overall size",
        "108 in wide by 59.5 in tall"
      ],
      [
        "Sign area",
        "44.62 square feet"
      ],
      [
        "Letter height",
        "23.5 in"
      ],
      [
        "Mounting",
        "Wireway, painted to match the facade"
      ],
      [
        "Location",
        "Cypress, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway finish",
        "Painted to match the facade colour"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "cane-island-nails-spa": {
    "service": "channel-letters",
    "drawn": "September 2026",
    "summary": "Cane Island Nails & Spa in Katy has two lines of front-lit channel letters on raceways, 126 inches wide and 31.5 inches tall, 27.56 square feet. The sign uses raspberry translucent vinyl on white faces and 10,000K LEDs.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters"
      ],
      [
        "Overall size",
        "126 in wide by 31.5 in tall"
      ],
      [
        "Sign area",
        "27.56 square feet"
      ],
      [
        "Letter height",
        "11 in for CANE ISLAND and 17.5 in for NAILS & SPA"
      ],
      [
        "Mounting",
        "Raceways"
      ],
      [
        "Location",
        "Katy, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white"
      ],
      [
        "LED colour temperature",
        "10,000K"
      ],
      [
        "Wireway",
        "2 in x 7 in"
      ],
      [
        "Returns",
        ".040 aluminum, black"
      ],
      [
        "Letter depth",
        "4 in channel letters with black trim returns"
      ],
      [
        "Backs",
        "3/16 white Dibond"
      ],
      [
        "Vinyl",
        "Metamark T Series Translucent 685 Raspberry"
      ],
      [
        "Fasteners",
        "3/8 in diameter x 5 in long"
      ],
      [
        "Wall attachment",
        "Sign and wireway mechanically fastened to the structural wall or backing; fasteners penetrate into structural backing"
      ],
      [
        "Attachment code",
        "Sign attachment to comply with 2021 IBC Appendix H"
      ],
      [
        "UL listing",
        "All electrical components and wiring to be UL listed"
      ]
    ],
    "electrical": [
      [
        "Primary connected load",
        "1.40 amps at 120 VAC, 60 Hz"
      ],
      [
        "Secondary load",
        "12 VDC, 6.0 amps"
      ],
      [
        "Total LED load",
        "72 watts"
      ],
      [
        "Power supply capacity",
        "120 watts"
      ],
      [
        "Power supplies",
        "Two 60-watt, 120 VAC input / 12 VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120 VAC circuit"
      ]
    ]
  },
  "cannavibes-dispensary": {
    "service": "channel-letters",
    "drawn": "January 2026",
    "summary": "CannaVibes Dispensary in Houston has a leaf logo and two lines of lit channel letters on a backer panel. The sign is 11.12 feet wide and 3 feet tall, 33.36 square feet.",
    "facts": [
      [
        "Sign type",
        "Lit channel letters and logo on a backer panel"
      ],
      [
        "Overall size",
        "11.12 ft wide by 3 ft tall"
      ],
      [
        "Sign area",
        "33.36 square feet"
      ],
      [
        "Letter height",
        "1.49 ft for the top line and 1.28 ft for the second"
      ],
      [
        "Logo size",
        "3.1 ft wide by 3.03 ft tall"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "caring-corner-childcare": {
    "service": "channel-letters",
    "drawn": "June 2026",
    "summary": "Caring Corner Childcare & Preschool in Magnolia has two signs. Channel letters with a round logo sit on a raceway over the entrance canopy, 127 inches wide, and a second set sits on a backer on the building wall, 174 inches wide.",
    "facts": [
      [
        "Sign type",
        "Channel letters with a round logo"
      ],
      [
        "Number of signs",
        "Two"
      ],
      [
        "Entrance sign",
        "127 in wide, on a raceway, with 17-inch letters and a 30-inch round logo"
      ],
      [
        "Wall sign",
        "174 in wide, on a backer, with 9-inch letters and a 30-inch round logo"
      ],
      [
        "Location",
        "Magnolia, TX"
      ]
    ],
    "specs": [
      [
        "Letter depth, entrance sign",
        "4.5 in"
      ],
      [
        "Letter depth, wall sign",
        "4 in"
      ]
    ]
  },
  "clara-vision": {
    "service": "channel-letters",
    "drawn": "August 2026",
    "summary": "Clara Vision in Houston has front-lit channel letters with a glasses logo between the two words and a large second line, EYE EXAMS. The sign is 191 inches wide and 57.5 inches tall, 71.62 square feet, on a 6-inch wireway.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and logo"
      ],
      [
        "Overall size",
        "191 in wide by 57.5 in tall"
      ],
      [
        "Sign area",
        "71.62 square feet"
      ],
      [
        "Letter height",
        "12 in for CLARA VISION and 32 in for EYE EXAMS"
      ],
      [
        "Logo width",
        "62 in"
      ],
      [
        "Mounting",
        "6-inch wireway"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white acrylic"
      ],
      [
        "Trim cap",
        "1 in trim cap"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White LED modules"
      ],
      [
        "Depth",
        "4 in"
      ],
      [
        "Wireway",
        "6 in wireway"
      ],
      [
        "Spacers",
        "Spacers required"
      ],
      [
        "Screws",
        "3/8 in x 3 in screws"
      ],
      [
        "UL listing",
        "All electrical components and wiring to be UL listed"
      ]
    ],
    "electrical": [
      [
        "Primary connected load",
        "1.40 amps at 120 VAC, 60 Hz"
      ],
      [
        "Secondary load",
        "12 VDC, 6.0 amps"
      ],
      [
        "Total LED load",
        "72 watts"
      ],
      [
        "Power supply capacity",
        "120 watts"
      ],
      [
        "Power supplies",
        "Two 60-watt, 120 VAC input / 12 VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120 VAC circuit"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston.",
    "story": [
      "The landlord allows a sign no wider than 80% of the storefront. We reworked the drawing to that limit on 18 August 2026, and the landlord approved it the next day.",
      "The permit application went to the city the day after that. The sign was installed on Saturday 3 October 2026, with the glasses logo on the same raceway as the letters."
    ]
  },
  "clear-lake-medical-plaza": {
    "service": "channel-letters",
    "drawn": "February 2026",
    "summary": "Clear Lake Medical Plaza in Houston has front-lit channel letters over the main entrance, 30.76 feet wide with 2-foot letters, 61.52 square feet. A wave accent 20 feet wide runs under the name, and the letters sit on an 8-inch wireway painted to match the building.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters with a wave accent"
      ],
      [
        "Letter line",
        "30.76 ft wide, 2 ft letters"
      ],
      [
        "Sign area",
        "61.52 square feet"
      ],
      [
        "Wave accent",
        "20 ft wide by 1.35 ft tall"
      ],
      [
        "Mounting",
        "8-inch wireway, painted to match the facade"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway",
        "8 in wireway"
      ],
      [
        "Wireway finish",
        "Painted to match the facade colour"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "copper-espresso-bar": {
    "service": "channel-letters",
    "drawn": "April 2026",
    "summary": "Copper Espresso Bar in Houston has the same set of channel letters on two faces of the building. Each is 11.34 feet wide and 3.43 feet tall, 38.89 square feet, lit from the front and from behind with 3000K LEDs.",
    "facts": [
      [
        "Sign type",
        "Channel letters lit from the front and from behind"
      ],
      [
        "Number of signs",
        "Two, on two faces of the building"
      ],
      [
        "Size of each sign",
        "11.34 ft wide by 3.43 ft tall"
      ],
      [
        "Area of each sign",
        "38.89 square feet"
      ],
      [
        "Letter height",
        "23.16 in for COPPER and 12 in for ESPRESSO BAR"
      ],
      [
        "Mounting",
        "1.5-inch standoffs"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white acrylic"
      ],
      [
        "Returns",
        ".040 aluminum painted Matthews 41313SP Dark Bronze"
      ],
      [
        "Letter depth",
        "5 in"
      ],
      [
        "Backs",
        "3/16 in clear acrylic"
      ],
      [
        "Standoffs",
        "1.5 in"
      ],
      [
        "LED colour temperature",
        "3000K bright white LEDs"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in, about every 2 ft"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 2 amps, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "coronation-theater": {
    "service": "channel-letters",
    "drawn": "May 2026",
    "summary": "Coronation Theater and Bar in Houston has halo-lit letters stacked vertically down a metal-panel wall, 7 feet 4.5 inches wide and 15 feet tall. The letters are 5 inches deep, painted Bonfire Red, and sit off the wall on standoffs.",
    "facts": [
      [
        "Sign type",
        "Halo-lit channel letters, stacked vertically"
      ],
      [
        "Overall size",
        "7 ft 4.5 in wide by 15 ft tall"
      ],
      [
        "Letter height",
        "29 in for the THEATER letters"
      ],
      [
        "Colour",
        "Bonfire Red"
      ],
      [
        "Mounting",
        "Standoffs"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Letters",
        "Aluminum back-lit letters, 5 in thick"
      ],
      [
        "Letter construction",
        "Welded aluminum letters"
      ],
      [
        "LED colour temperature",
        "3000K"
      ],
      [
        "Fixing",
        "5 in screws with standoffs"
      ],
      [
        "Screws",
        "Minimum 5 in screws, with spacers"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ],
      [
        "Backing behind the wall panels",
        "Wood backing acting as blocking"
      ],
      [
        "Extra support",
        "Additional 2x4s for support"
      ],
      [
        "Power supplies, UL",
        "UL-listed Class 2 LED drivers"
      ]
    ],
    "electrical": [
      [
        "Primary",
        "120V AC, single phase, 60Hz, 2.1A input load"
      ],
      [
        "Secondary",
        "12V DC, 15A, 180W total connected LED load, about 0.18 kVA"
      ],
      [
        "Power supplies",
        "UL-listed Class 2 LED drivers, quantity as required"
      ],
      [
        "Disconnect",
        "Sign disconnect per NEC Article 600"
      ],
      [
        "Final connection",
        "By a licensed electrician"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "dice-fortress": {
    "service": "channel-letters",
    "drawn": "August 2026",
    "summary": "Dice Fortress in Jersey Village has a three-part sign: a lit castle logo, channel letters on a raceway, and a box sign for the tagline. Together they are 194 inches wide and 39 inches tall, and the drawing gives the area as 48.5 square feet.",
    "facts": [
      [
        "Sign type",
        "Lit logo sign, front-lit channel letters and a box sign"
      ],
      [
        "Overall size",
        "194 in wide by 39 in tall"
      ],
      [
        "Sign area",
        "48.5 square feet"
      ],
      [
        "Logo sign",
        "56.5 in wide by 39 in tall, with a printed graphic face"
      ],
      [
        "Channel letters",
        "132 in wide, 19.5 in tall, on a raceway"
      ],
      [
        "Tagline box sign",
        "9 in tall"
      ],
      [
        "Location",
        "Jersey Village, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white"
      ],
      [
        "LED colour temperature",
        "6400K"
      ],
      [
        "Returns",
        ".040 aluminum, painted the building colour"
      ],
      [
        "Backs",
        ".050 aluminum"
      ],
      [
        "Screws",
        "3/8 in x 3 in"
      ],
      [
        "Fasteners",
        "Existing wall construction to be verified in the field; fasteners must reach structural backing"
      ],
      [
        "Wall penetrations",
        "All sealed"
      ]
    ],
    "electrical": [
      [
        "Primary connected load",
        "2.1 amps at 120VAC, 60Hz"
      ],
      [
        "Secondary load",
        "12VDC, 6.0 amps"
      ],
      [
        "Total connected LED load",
        "72 watts"
      ],
      [
        "Total power supply capacity",
        "120 watts"
      ],
      [
        "Power supplies",
        "Two 60-watt, 120VAC input / 12VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120VAC circuit"
      ]
    ],
    "story": [
      "The first call was on 6 August 2026 and the quote went out the same day.",
      "The sign was built and ready on 5 October. Install was then held about a week while the landlord finished permits for the building's renovation."
    ]
  },
  "don-bar-bakery": {
    "service": "channel-letters",
    "drawn": "December 2025",
    "summary": "Don Bar and Bakery in Tomball has a cherry logo, a script Don and front-lit channel letters for BAR & BAKERY. The sign is 25.38 feet wide and 4.13 feet tall, 104.81 square feet.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and logo"
      ],
      [
        "Overall size",
        "25.38 ft wide by 4.13 ft tall"
      ],
      [
        "Sign area",
        "104.81 square feet"
      ],
      [
        "Letter height",
        "16 in for BAR & BAKERY; the capital D is 41.04 in"
      ],
      [
        "Location",
        "Tomball, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "elite-career-institute": {
    "service": "channel-letters",
    "drawn": "January 2026",
    "summary": "Elite Career Institute of Texas in Stafford has a round logo and front-lit channel letters on a wireway. The sign is 11.78 feet wide and 4 feet tall, 47.12 square feet, with 24-inch letters for ELITE.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and round logo"
      ],
      [
        "Overall size",
        "11.78 ft wide by 4 ft tall"
      ],
      [
        "Sign area",
        "47.12 square feet"
      ],
      [
        "Letter height",
        "24 in for ELITE and 12 in for the second line"
      ],
      [
        "Mounting",
        "Wireway, painted to match the facade"
      ],
      [
        "Colours",
        "White, navy blue, orange and grey"
      ],
      [
        "Location",
        "Stafford, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway finish",
        "Painted to match the facade colour"
      ],
      [
        "Wireway size",
        "12 in wireway"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "fire-form-pilates-lagree": {
    "service": "channel-letters",
    "drawn": "July 2026",
    "summary": "Fire Form Pilates & Lagree in Manvel has front-lit channel letters over a capsule-shaped box sign for the second line. The sign is 139 inches wide and 36 inches tall, 34.75 square feet, with 22-inch letters.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters over a capsule box sign"
      ],
      [
        "Overall size",
        "139 in wide by 36 in tall"
      ],
      [
        "Sign area",
        "34.75 square feet"
      ],
      [
        "Letter height",
        "22 in for FIRE FORM"
      ],
      [
        "Capsule box sign",
        "11.5 in tall and 4 in deep"
      ],
      [
        "Location",
        "Manvel, TX"
      ]
    ],
    "specs": [
      [
        "Letters: returns and back",
        "1.5 in deep stainless steel, flush mounted"
      ],
      [
        "Letters: LED",
        "White LED modules with UL-listed Class 2 power supplies"
      ],
      [
        "Capsule box: depth",
        "4 in capsule"
      ],
      [
        "Capsule box: face",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Capsule box: vinyl",
        "Black vinyl on the face"
      ],
      [
        "Capsule box: trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Capsule box: returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Capsule box: back",
        "Black aluminum"
      ],
      [
        "Capsule box: LED",
        "White"
      ],
      [
        "Capsule box: mounting",
        "Rectangle box sign flush mounted to the wall"
      ],
      [
        "Capsule box: screws",
        "3/8 in by 3 in screws"
      ]
    ],
    "electrical": [
      [
        "Primary connected load",
        "1.40 amps at 120VAC, 60Hz"
      ],
      [
        "Secondary electrical load",
        "12VDC, 6.0 amps"
      ],
      [
        "Total connected LED load",
        "72 watts"
      ],
      [
        "Total power supply capacity",
        "120 watts"
      ],
      [
        "Power supplies",
        "Two 60-watt, 120VAC input / 12VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120VAC circuit"
      ]
    ],
    "story": [
      "We installed the storefront sign on the evening of 9 October 2026, after the studio had closed for the day.",
      "On the same visit we measured the plaza monument, and the studio's panels went onto both sides of it on 26 October."
    ]
  },
  "flex-fit-pilates": {
    "service": "channel-letters",
    "drawn": "February 2026",
    "summary": "Flex Fit Pilates in Sugar Land has the same line of front-lit channel letters on two faces of the building. Each is 17 feet wide with 15-inch letters, 20.74 square feet, on a wireway with dark bronze trim and returns.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters"
      ],
      [
        "Number of signs",
        "Two, on two faces of the building"
      ],
      [
        "Size of each sign",
        "17 ft wide by 1.22 ft tall"
      ],
      [
        "Area of each sign",
        "20.74 square feet"
      ],
      [
        "Letter height",
        "15 in for FLEX FIT"
      ],
      [
        "Mounting",
        "Wireway"
      ],
      [
        "Location",
        "Sugar Land, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Dark bronze anodized aluminum, 1 in"
      ],
      [
        "Returns",
        "Dark bronze, 4 in depth"
      ],
      [
        "Finish",
        "Dark bronze parts are anodized aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway",
        "Two 1 in wireways painted to match the facade colour"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "froosta": {
    "service": "channel-letters",
    "drawn": "May 2026",
    "summary": "Froosta in Houston has back-lit channel letters with a cup logo and a tagline line, 210 inches wide and 36 inches tall, 52.5 square feet. The letters are 5 inches deep on 1.5-inch standoffs, with 2700K LEDs behind them.",
    "facts": [
      [
        "Sign type",
        "Back-lit channel letters and logo"
      ],
      [
        "Overall size",
        "210 in wide by 36 in tall"
      ],
      [
        "Sign area",
        "52.5 square feet"
      ],
      [
        "Letter height",
        "24.5 in for FROOSTA and 7 in for the tagline"
      ],
      [
        "Mounting",
        "1.5-inch standoffs"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Returns",
        ".040 aluminum painted Matthews 41313SP Dark Bronze"
      ],
      [
        "Letter depth",
        "5 in"
      ],
      [
        "Backs",
        "3/16 in clear acrylic"
      ],
      [
        "Standoffs",
        "1.5 in standoffs"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ],
      [
        "UL listing",
        "Power supplies are UL-listed Class 2 LED drivers"
      ]
    ],
    "electrical": [
      [
        "Primary load",
        "120V AC, single phase, 60Hz, 2.1A input load"
      ],
      [
        "Secondary load",
        "12V DC LED lighting, 180W total connected LED load"
      ],
      [
        "Power supply",
        "UL-listed Class 2 LED drivers, quantity as required"
      ],
      [
        "Disconnect",
        "Sign disconnect per NEC Article 600"
      ],
      [
        "Final connection",
        "By a licensed electrician"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston.",
    "story": [
      "The first call came on 21 April 2026 and the mockup went out three days later. We met the owner at the store on 13 May and worked out the letter sizes on site, so the logo would not crowd the neighbouring tenants' signs.",
      "The City of Houston permit took two weeks: we applied on 18 May and it was approved on 2 June. A week of heavy rain paused lit-sign installs, and the signs went up on 27 June.",
      "The job also covered inserts on both sides of the plaza monument."
    ]
  },
  "go-church": {
    "service": "storefront-signs",
    "drawn": "June 2026",
    "summary": "GO Church in Katy has a square lit cabinet sign, 10 feet by 10 feet, stud-mounted on a feature wall. The drawing calls it dual-lit: the white acrylic face lights up and light also shows around the cabinet.",
    "facts": [
      [
        "Sign type",
        "Dual-lit cabinet sign"
      ],
      [
        "Overall size",
        "10 ft wide by 10 ft tall"
      ],
      [
        "Mounting",
        "Stud mounted"
      ],
      [
        "Location",
        "Katy, TX"
      ]
    ],
    "specs": [
      [
        "Face",
        "3/16 white acrylic"
      ],
      [
        "Backs",
        "Clear acrylic"
      ],
      [
        "Returns",
        "5 in black coil"
      ],
      [
        "Trim cap",
        "2 in trim cap"
      ],
      [
        "LED colour",
        "White LEDs"
      ],
      [
        "Mounting",
        "Stud mounted"
      ],
      [
        "Spacers",
        "Spacers between sign and building fascia"
      ],
      [
        "UL / NEC",
        "UL listed Class 2 low-voltage LED system, conforms to UL 48 and NEC 600"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 120V input, 12V output"
      ],
      [
        "Switch",
        "On / off switch"
      ],
      [
        "System",
        "Low-voltage LED lighting system, UL listed Class 2, conforms to UL 48 and NEC 600"
      ],
      [
        "Lighting type",
        "Low voltage LED lighting"
      ]
    ],
    "made": "We designed this sign, prepared the permit drawing, and installed it with our own crew.",
    "story": [
      "The first call was on 5 June 2026 and renderings went out the next morning. The design was approved on 9 June after two rounds of same-day changes.",
      "The church was moving buildings, so the job included taking down the sign at the old building by a fixed date in August. The blue was matched to the church's own colour code, and a sample was approved before the face was made.",
      "The permit came through on 7 July. Install waited for the site's concrete work to finish, and the sign went up on 28 August 2026."
    ]
  },
  "gyro-king": {
    "service": "channel-letters",
    "drawn": "June 2026",
    "summary": "Gyro King in Houston has front-lit channel letters with a crown above the name, mounted flush to the wall. The original set is 17 feet 7.25 inches wide and 3 feet 10.25 inches tall, 54.99 square feet, with 2-foot letters.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and crown logo"
      ],
      [
        "Overall size",
        "17 ft 7.25 in wide by 3 ft 10.25 in tall"
      ],
      [
        "Sign area",
        "54.99 square feet"
      ],
      [
        "Letter height",
        "2 ft"
      ],
      [
        "Crown",
        "3 ft 1 in wide by 1 ft 7.5 in tall"
      ],
      [
        "Mounting",
        "Flush to the wall"
      ],
      [
        "Later addition",
        "A drawing dated August 2026 adds a script Halal, 44 in by 21.5 in, above the name"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 white acrylic"
      ],
      [
        "Backs",
        ".063 aluminum"
      ],
      [
        "Returns",
        "5 in yellow aluminum returns"
      ],
      [
        "Trim cap",
        "1 in yellow trim cap"
      ],
      [
        "LED",
        "White LED modules"
      ],
      [
        "Mounting",
        "Direct mounted (flush to the building fascia)"
      ],
      [
        "Fixings",
        "3/8 in threaded rod or 3/8 in lag bolts"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ],
      [
        "UL listing",
        "UL listed Class 2 lighting system; conforms to UL 48 and NEC 600"
      ],
      [
        "Face",
        "3/16 in white acrylic with printed graphics"
      ],
      [
        "Trim cap colour",
        "Yellow/gold"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 2 amps, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Loads",
        "Primary 120V AC, 60Hz, 2.1A input load; secondary 12V DC LED illumination, 180W total connected LED load"
      ],
      [
        "Drivers",
        "UL-listed Class 2 LED drivers, quantity as required"
      ],
      [
        "Disconnect",
        "Sign disconnect per NEC Article 600"
      ],
      [
        "Primary connected load",
        "1.40 amps at 120VAC, 60Hz"
      ],
      [
        "Secondary electrical load",
        "12VDC, 6.0 amps"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston.",
    "story": [
      "The permit was approved on 22 June 2026 and the storefront sign went up on 2 July.",
      "The job then grew to interior wall graphics, an order-here sign, a sidewalk sign and a grand-opening banner. The city's sign inspection was on 29 October, a week before the restaurant's grand opening on 6 November."
    ]
  },
  "hashtag-india": {
    "service": "channel-letters",
    "drawn": "March 2026",
    "summary": "Hashtag India in Spring has two matching sets of front-lit channel letters with its logo, one on each wall of a corner building. Each set is 20 feet wide and 3.75 feet tall, 75 square feet, with letters 29.5 inches high.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters, logo and tagline panel"
      ],
      [
        "Number of signs",
        "Two, one on each wall"
      ],
      [
        "Size of each sign",
        "20 ft wide by 3.75 ft tall"
      ],
      [
        "Area of each sign",
        "75 square feet"
      ],
      [
        "Letter height",
        "29.5 in"
      ],
      [
        "Face colours",
        "White, black, orange and deep orange"
      ],
      [
        "Location",
        "Spring, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "hemp-social": {
    "service": "channel-letters",
    "drawn": "July 2026",
    "summary": "Hemp Social in Houston has front-lit channel letters mounted on aluminum backplates that carry a green halo. The sign is 12 feet wide and 6 feet 9.5 inches tall overall, with 2-foot letters.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters on halo-lit backplates"
      ],
      [
        "Overall size",
        "12 ft wide by 6 ft 9.5 in tall"
      ],
      [
        "Letter height",
        "2 ft, or 2 ft 6 in with the backplate"
      ],
      [
        "Lighting",
        "White LEDs in the letters, green LEDs for the halo"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white acrylic"
      ],
      [
        "Returns",
        "3 in black coil"
      ],
      [
        "Trim cap",
        "1 in black trim cap"
      ],
      [
        "LED colour",
        "White LED modules"
      ],
      [
        "Halo LED colour",
        "Green LED modules"
      ],
      [
        "Backplate",
        ".063 aluminum / 1/8 in backplate (cloud shape)"
      ],
      [
        "Halo lighting",
        "LED strip behind the backplate"
      ],
      [
        "Mounting",
        "Backplate mounted with wireway"
      ],
      [
        "Wireway",
        "Aluminum wireway"
      ],
      [
        "Wireway finish",
        "Painted to match the wall colour"
      ],
      [
        "Fixings",
        "3/8 in threaded rod or 3/8 in lag bolt, with mounting angles"
      ]
    ],
    "electrical": [
      [
        "Lighting system",
        "Low-voltage LED lighting system, UL listed Class 2, conforming to UL 48 and NEC 600"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "hottest-collection": {
    "service": "storefront-signs",
    "drawn": "May 2026",
    "summary": "The Hottest Collection in Houston has a lit cloud-shaped sign, 108.5 inches wide and 48 inches tall, 36.17 square feet. It has an acrylic face with a translucent vinyl graphic and black aluminum returns 4 inches deep.",
    "facts": [
      [
        "Sign type",
        "Lit cloud-shaped cabinet sign"
      ],
      [
        "Overall size",
        "108.5 in wide by 48 in tall"
      ],
      [
        "Sign area",
        "36.17 square feet"
      ],
      [
        "Mounting",
        "Flush to the wall"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Graphics",
        "Cloud-shaped sign with graphic vinyl applied"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Mounting",
        "Flush mounted to the wall"
      ],
      [
        "Anchors",
        "3 in concrete screws with plastic sleeves"
      ],
      [
        "Screws",
        "3/8 in x 3 in screws"
      ],
      [
        "UL listing",
        "Power supplies are UL-listed Class 2 LED drivers"
      ]
    ],
    "electrical": [
      [
        "Primary and secondary load",
        "120V AC, single phase, 60Hz, 2.1A input; 12V DC LED lighting, 180W total connected LED load"
      ],
      [
        "Power supply",
        "UL-listed Class 2 LED drivers, quantity as required"
      ],
      [
        "Disconnect",
        "Sign disconnect per NEC Article 600"
      ],
      [
        "Final connection",
        "By a licensed electrician"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston.",
    "made": "We designed this sign, prepared the permit drawing, and installed it with our own crew.",
    "story": [
      "We visited the store to measure on 14 April 2026 and sent four mockups, lit and non-lit, the next day.",
      "The City of Houston approved the permit on 14 May, six days after the signed application went in. The sign was built six days after that. The job also included door vinyl with the opening hours."
    ]
  },
  "ignite-pilates": {
    "service": "channel-letters",
    "drawn": "July 2026",
    "summary": "Ignite Pilates in Brookshire has halo-lit reverse channel letters with a boxed logo mark, 193 inches wide and 46 inches tall, 61.65 square feet. The job also covered door vinyl and two vinyl graphics for the plaza monument.",
    "facts": [
      [
        "Sign type",
        "Halo-lit reverse channel letters"
      ],
      [
        "Overall size",
        "193 in wide by 46 in tall"
      ],
      [
        "Sign area",
        "61.65 square feet"
      ],
      [
        "Letter height",
        "14 in"
      ],
      [
        "Mounting",
        "1.5-inch standoffs"
      ],
      [
        "Location",
        "Brookshire, TX"
      ]
    ],
    "signs": [
      [
        "Wall sign",
        "Halo-lit reverse channel letters",
        "193 in by 46 in",
        "61.65 sq ft"
      ],
      [
        "Door vinyl",
        "Vinyl on the existing door",
        "20 in by 16.5 in",
        "Not printed"
      ],
      [
        "Monument graphics",
        "Two vinyl graphics on the plaza monument",
        "42.5 in by 10 in each",
        "2.95 sq ft"
      ]
    ],
    "specs": [
      [
        "Wall letters: letter depth",
        "1.5 in"
      ],
      [
        "Wall letters: backs",
        "3/16 in clear acrylic"
      ],
      [
        "Wall letters: LED colour",
        "White"
      ],
      [
        "Wall letters: standoffs",
        "1.5 in standoffs"
      ],
      [
        "Wall letters: bolts per piece",
        "Minimum of 3 per letter piece"
      ],
      [
        "Wall letters: bolt type",
        "Non-corrosive, 3/8 in by 6 in"
      ],
      [
        "Wall letters: power supplies, UL",
        "UL-listed Class 2 LED drivers"
      ],
      [
        "Door vinyl: material",
        "White adhesive vinyl"
      ],
      [
        "Monument: material",
        "Vinyl graphics, quantity 2, on the existing panel"
      ]
    ],
    "electrical": [
      [
        "Primary",
        "120V AC, single phase, 60Hz, 2.1A input load"
      ],
      [
        "Secondary",
        "12V DC LED illumination"
      ],
      [
        "Secondary load",
        "15A, 180W total connected LED load, 0.18 kVA"
      ],
      [
        "Power supplies",
        "UL-listed Class 2 LED drivers, quantity as required"
      ],
      [
        "Disconnect",
        "Sign disconnect per NEC Article 600"
      ],
      [
        "Final connection",
        "By a licensed electrician"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Brookshire.",
    "story": [
      "The studio was a new location in a development still being built. The plaza's monument sign did not exist yet when the order was placed.",
      "Three approvals came before fabrication: the landlord, who approved on 26 June 2026, the homeowners' association, and the city permit. The sign was installed on 22 October 2026."
    ]
  },
  "in-step-posh-salon": {
    "service": "channel-letters",
    "drawn": "July 2026",
    "summary": "In-Step Dance Center in Spring has its script logo in face-lit channel letters, flush mounted on the upper sign band of the building. The sign is 13 feet 0.5 inches wide and 5 feet 6 inches tall.",
    "facts": [
      [
        "Sign type",
        "Face-lit channel letters"
      ],
      [
        "Overall size",
        "13 ft 0.5 in wide by 5 ft 6 in tall"
      ],
      [
        "Letter height",
        "9.5 in for DANCE CENTER"
      ],
      [
        "Mounting",
        "Flush to the wall"
      ],
      [
        "Location",
        "Spring, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 white acrylic with day/night vinyl applied"
      ],
      [
        "Backs",
        ".063 aluminum"
      ],
      [
        "Returns",
        "5 in deep, black coil"
      ],
      [
        "Trim cap",
        "1 in, black"
      ],
      [
        "LED",
        "White LED modules"
      ],
      [
        "Mounting",
        "Direct mounted (flush to the building fascia)"
      ],
      [
        "Fixings",
        "3/8 in threaded rod or 3/8 in lag bolts"
      ],
      [
        "UL listing",
        "UL listed Class 2 lighting system; conforms to UL 48 and NEC 600"
      ]
    ],
    "electrical": [
      [
        "Lighting system",
        "LED illuminated channel letters, flush mounted, low voltage LED"
      ],
      [
        "Power supply",
        "LED power supply, 120V input, 12V output"
      ],
      [
        "Switch",
        "On / off switch at the power supply"
      ],
      [
        "Code",
        "UL listed Class 2; conforms to UL 48 and NEC 600"
      ]
    ],
    "story": [
      "The dance studio had moved across the street and needed its sign up before its grand opening on 15 August 2026. The enquiry came on 27 May, we measured the site the next day, and design renderings followed within a week.",
      "The sign sits at the top of the building, higher than a standard 50-foot boom truck reaches. We brought in a taller truck and installed it on the evening of 11 August.",
      "The owner asked for photos of the sign being built for a scrapbook about the move, and we sent them."
    ]
  },
  "jamaica-pon-di-road": {
    "service": "channel-letters",
    "drawn": "July 2026",
    "summary": "Jamaica Pon Di Road in Missouri City has two signs: the palm logo and channel letters on the front, 144 inches by 96.5 inches (96.5 square feet), and a palm-and-J logo on the back, 91 inches by 88 inches (55.61 square feet). Both are lit from the front and from behind.",
    "facts": [
      [
        "Sign type",
        "Channel letters and logos lit from the front and from behind"
      ],
      [
        "Number of signs",
        "Two, front and back of the building"
      ],
      [
        "Letter height",
        "25.5 in for JAMAICA"
      ],
      [
        "Mounting",
        "Standoffs"
      ],
      [
        "Location",
        "Missouri City, TX"
      ]
    ],
    "signs": [
      [
        "Sign A, front",
        "Palm logo, channel letters and tagline",
        "144 in by 96.5 in",
        "96.5 sq ft"
      ],
      [
        "Sign B, back",
        "Palm and letter J logo",
        "91 in by 88 in",
        "55.61 sq ft"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white acrylic"
      ],
      [
        "Backs",
        "3/16 in clear acrylic"
      ],
      [
        "Letter depth",
        "4 in"
      ],
      [
        "Standoffs",
        "1.5 in"
      ],
      [
        "Returns",
        ".040 aluminum, black"
      ],
      [
        "Trim cap",
        "Black"
      ],
      [
        "LED colour temperature",
        "3000K bright white LEDs"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 2 amps, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "story": [
      "The owners came to our shop in April 2026 to go through the project in person. The design then went through rounds of landlord changes.",
      "Once those were settled the sign was built in about ten days. Our installer worked until about 3am on 4 August 2026 to have the front sign up for the restaurant's opening.",
      "Door lettering and a panel on the plaza monument followed on 24 August."
    ]
  },
  "jbd-jewelry": {
    "service": "storefront-signs",
    "drawn": "July 2026",
    "summary": "JBD Jewelry in Houston has a wall-mounted lit box sign with a printed graphic face. It is 108 inches wide, 48 inches tall and 4 inches deep, 36 square feet.",
    "facts": [
      [
        "Sign type",
        "Lit box sign with a printed face"
      ],
      [
        "Overall size",
        "108 in wide by 48 in tall"
      ],
      [
        "Sign area",
        "36 square feet"
      ],
      [
        "Depth",
        "4 in"
      ],
      [
        "Mounting",
        "Flush to the wall"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Face",
        "3/16 in white acrylic with translucent vinyl graphics applied to the first surface"
      ],
      [
        "Trim cap",
        "1 in trim cap"
      ],
      [
        "Cabinet",
        "Fabricated black aluminum, 4 in overall depth"
      ],
      [
        "Back",
        "Black aluminum"
      ],
      [
        "Box depth",
        "4 in box sign"
      ],
      [
        "Screws",
        "3/8 in by 3 in screws"
      ]
    ],
    "electrical": [
      [
        "Primary connected load",
        "1.40 amps at 120VAC, 60Hz"
      ],
      [
        "Secondary electrical load",
        "12VDC, 6.0 amps"
      ],
      [
        "Total connected LED load",
        "72 watts"
      ],
      [
        "Total power supply capacity",
        "120 watts"
      ],
      [
        "Power supplies",
        "Two 60-watt, 120VAC input / 12VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120VAC circuit"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston.",
    "made": "We designed this sign, prepared the permit drawing, and installed it with our own crew."
  },
  "jm-food-mart": {
    "service": "channel-letters",
    "drawn": "June 2026",
    "summary": "JM Food Mart in Houston has a round logo cabinet and front-lit channel letters for FOOD MART on one raceway. The sign is 17 feet 5.75 inches wide with 2-foot letters, 35.05 square feet.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters with a round logo cabinet"
      ],
      [
        "Overall size",
        "17 ft 5.75 in wide by 2 ft tall"
      ],
      [
        "Sign area",
        "35.05 square feet"
      ],
      [
        "Letter height",
        "2 ft"
      ],
      [
        "Mounting",
        "Raceway"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white acrylic"
      ],
      [
        "Backs",
        ".063 aluminum"
      ],
      [
        "Returns",
        "5 in deep, painted black"
      ],
      [
        "Trim cap",
        "1 in black trim cap"
      ],
      [
        "LED colour",
        "White LED modules"
      ],
      [
        "Mounting",
        "Raceway mounted"
      ],
      [
        "Raceway finish",
        "Raceway painted to match the wall colour"
      ],
      [
        "UL listing",
        "UL listed Class 2 low-voltage LED system; conforms to UL 48 and NEC 600"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "jys": {
    "service": "channel-letters",
    "drawn": "February 2026",
    "summary": "JYS in Cypress has a script logo in front-lit channel letters with a tagline panel underneath, on a wireway above the entry canopy. The sign is 8 feet wide and 4.88 feet tall, 39.04 square feet.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters with a tagline panel"
      ],
      [
        "Overall size",
        "8 ft wide by 4.88 ft tall"
      ],
      [
        "Sign area",
        "39.04 square feet"
      ],
      [
        "Script logo",
        "8 ft wide by 3.38 ft tall"
      ],
      [
        "Mounting",
        "Wireway"
      ],
      [
        "Location",
        "Cypress, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway",
        "Painted to match the facade colour"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "karma-kolache-macarons": {
    "service": "channel-letters",
    "drawn": "March 2026",
    "summary": "Karma Kolache & Macarons in Sugar Land has two lines of front-lit channel letters, each on its own wireway. The sign is 12.41 feet wide and 3.66 feet tall, 45.42 square feet, with 28.25-inch letters for KARMA.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters"
      ],
      [
        "Overall size",
        "12.41 ft wide by 3.66 ft tall"
      ],
      [
        "Sign area",
        "45.42 square feet"
      ],
      [
        "Letter height",
        "28.25 in for KARMA and 9.51 in for the second line"
      ],
      [
        "Mounting",
        "Two wireways, painted to match the facade"
      ],
      [
        "Location",
        "Sugar Land, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway finish",
        "Painted to match the facade colour"
      ],
      [
        "Wireway, top line",
        "141.84 in wide, 8.23 in high"
      ],
      [
        "Wireway, second line",
        "141.84 in wide, 4.38 in high"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "luce-avenue-coffee": {
    "service": "channel-letters",
    "drawn": "May 2026",
    "summary": "Luce Avenue Coffee Roasters in Houston has a halo-lit logo and letters on the side wall, 13.9 feet wide and 4 feet tall, 55.6 square feet. A second line of front-lit channel letters, 25.27 feet wide, stands on the entrance canopy.",
    "facts": [
      [
        "Sign type",
        "Halo-lit channel letters and logo, plus front-lit canopy letters"
      ],
      [
        "Number of signs",
        "Two"
      ],
      [
        "Letter height, wall sign",
        "12.6 in for LUCE AVENUE and 7.9 in for COFFEE ROASTERS"
      ],
      [
        "Logo",
        "64.6 in wide by 48 in tall"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "signs": [
      [
        "Sign A, side wall",
        "Halo-lit letters and logo",
        "13.9 ft by 4 ft",
        "55.6 sq ft"
      ],
      [
        "Sign B, entrance canopy",
        "Front-lit channel letters, 15 in tall",
        "25.27 ft by 1.25 ft",
        "31.58 sq ft"
      ]
    ],
    "specs": [
      [
        "Sign A faces",
        "Black aluminum"
      ],
      [
        "Sign A face gauge",
        ".063 aluminum face"
      ],
      [
        "Sign A returns",
        ".063 aluminum, 5 in depth"
      ],
      [
        "Sign A backs",
        "3/16 in clear Lexan"
      ],
      [
        "Sign A LED colour",
        "White"
      ],
      [
        "Sign A anchors",
        "Threaded anchor bolts with cover sleeves, painted to match the fascia"
      ],
      [
        "Sign A spacing off the wall",
        "2 in spacing"
      ],
      [
        "Sign B faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Sign B trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Sign B returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Sign B backs",
        "Black aluminum"
      ]
    ],
    "electrical": [
      [
        "Sign A power supply",
        "LED power supply, 60 watts input, 12 volts output"
      ],
      [
        "Sign A power supply location and disconnect",
        "Mounted remotely behind the fascia in transformer boxes with a disconnect switch"
      ],
      [
        "Sign A whip length",
        "Electric wire extended only 6 ft"
      ],
      [
        "Sign B power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "luxe-lash-studio": {
    "service": "channel-letters",
    "drawn": "September 2026",
    "summary": "Luxe Lash Studio in Houston has two lines of front-lit channel letters on raceways, 137 inches wide and 56 inches tall, 53.27 square feet. The LUXE letters are 34.5 inches tall and the sign uses raspberry translucent vinyl on white faces.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters"
      ],
      [
        "Overall size",
        "137 in wide by 56 in tall"
      ],
      [
        "Sign area",
        "53.27 square feet"
      ],
      [
        "Letter height",
        "34.5 in for LUXE and 15 in for LASH STUDIO"
      ],
      [
        "Mounting",
        "Raceways"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white"
      ],
      [
        "LED colour temperature",
        "10,000K"
      ],
      [
        "Wireway",
        "2 in x 7 in"
      ],
      [
        "Returns",
        ".040 aluminum, black"
      ],
      [
        "Backs",
        "3/16 white Dibond"
      ],
      [
        "Vinyl",
        "Metamark T Series Translucent 685 Raspberry"
      ],
      [
        "Screws",
        "3/8 in x 3 in screws"
      ],
      [
        "Fastening",
        "Existing wall construction to be verified in field; fasteners to penetrate into structural backing"
      ],
      [
        "Sealing",
        "Seal all penetrations and provide drain holes"
      ],
      [
        "UL listing",
        "Sign to be UL 48 listed and labeled for exterior use"
      ]
    ],
    "electrical": [
      [
        "Primary connected load",
        "1.40 amps at 120 VAC, 60 Hz"
      ],
      [
        "Secondary load",
        "12 VDC, 6.0 amps"
      ],
      [
        "Total LED load",
        "72 watts"
      ],
      [
        "Power supply capacity",
        "120 watts"
      ],
      [
        "Power supplies",
        "Two 60-watt, 120 VAC input / 12 VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120 VAC circuit"
      ]
    ]
  },
  "meerut-bbq-house": {
    "service": "channel-letters",
    "drawn": "February 2026",
    "summary": "Meerut BBQ House in Sugar Land has three sets of front-lit channel letters with 30-inch letters. One set is letters only, 26.82 feet wide (67.05 square feet), and two sets carry the round logo, 30.18 feet wide and 140.63 square feet each.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and logo"
      ],
      [
        "Number of signs",
        "Three, on three elevations"
      ],
      [
        "Letter height",
        "30 in"
      ],
      [
        "Lighting",
        "White LEDs"
      ],
      [
        "Location",
        "Sugar Land, TX"
      ]
    ],
    "signs": [
      [
        "Sign A",
        "Channel letters",
        "26.82 ft by 2.5 ft",
        "67.05 sq ft"
      ],
      [
        "Sign B",
        "Channel letters and round logo, on a wireway",
        "30.18 ft by 4.66 ft",
        "140.63 sq ft"
      ],
      [
        "Sign C",
        "Channel letters and round logo, on a wireway",
        "30.18 ft by 4.66 ft",
        "140.63 sq ft"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway",
        "12 in wireway"
      ],
      [
        "Wireway finish",
        "Painted to match the facade colour"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "memorial-luxury-villas": {
    "service": "channel-letters",
    "drawn": "September 2026",
    "summary": "Memorial Luxury Villas in Houston has lit channel letters on a raceway fixed to the community's existing steel fence. The sign is 165 inches wide and 36 inches tall, 41.25 square feet, with 4-inch-deep letters and 10,000K LEDs.",
    "facts": [
      [
        "Sign type",
        "Lit channel letters on a fence-mounted raceway"
      ],
      [
        "Overall size",
        "165 in wide by 36 in tall"
      ],
      [
        "Sign area",
        "41.25 square feet"
      ],
      [
        "Letter height",
        "19.5 in for MEMORIAL and 14 in for LUXURY VILLAS"
      ],
      [
        "Mounting",
        "Raceway on the existing steel fence"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white"
      ],
      [
        "LED colour temperature",
        "10,000K"
      ],
      [
        "Wireway / raceway size",
        "2 in x 7 in"
      ],
      [
        "Returns",
        ".040 aluminum painted black"
      ],
      [
        "Backs",
        ".050 aluminum"
      ],
      [
        "Letter depth",
        "4 in deep channel letters"
      ],
      [
        "Screws",
        "3/8 in x 1 in screws"
      ],
      [
        "Fastening",
        "Fasteners penetrate into structural backing; existing construction verified in field"
      ]
    ],
    "electrical": [
      [
        "Primary load",
        "1.40 amps at 120VAC, 60Hz"
      ],
      [
        "Secondary load",
        "12VDC, 6.0 amps"
      ],
      [
        "LED load",
        "72 watts total connected"
      ],
      [
        "Power supply capacity",
        "120 watts total"
      ],
      [
        "Power supply",
        "Two 60-watt, 120VAC input / 12VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120VAC circuit"
      ]
    ]
  },
  "nautical-bowls": {
    "service": "channel-letters",
    "drawn": "April 2026",
    "summary": "At Nautical Bowls in Missouri City we added a second line of front-lit channel letters under the existing name and re-aligned the existing letters on their wireway. The finished sign is 10 feet 10 inches wide and 2 feet 6 inches tall, 26.26 square feet.",
    "facts": [
      [
        "Work done",
        "A new second line of channel letters; existing top line re-aligned"
      ],
      [
        "Sign type",
        "Front-lit channel letters"
      ],
      [
        "Overall size",
        "10 ft 10 in wide by 2 ft 6 in tall"
      ],
      [
        "Sign area",
        "26.26 square feet"
      ],
      [
        "Letter height",
        "1 ft 4 in for the top line and 8.75 in for the new line"
      ],
      [
        "Mounting",
        "Existing wireway"
      ],
      [
        "Location",
        "Missouri City, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in #73218 white acrylic"
      ],
      [
        "Returns",
        "5 in x .040 in, dark bronze"
      ],
      [
        "Trim cap",
        "1 in dark bronze Jewelite"
      ],
      [
        "Backs",
        ".040 in aluminum"
      ],
      [
        "LED",
        "4000K natural white LED modules"
      ],
      [
        "Wireway",
        "2 in deep, 5 in high"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Missouri City.",
    "made": "We drew this job, built the new line of letters in our Houston shop, and installed it with our own crew."
  },
  "new-promise-neuropathy": {
    "service": "channel-letters",
    "drawn": "January 2026",
    "summary": "New Promise Neuropathy in Missouri City has three signs: the name in front-lit channel letters on two walls, each 23.93 feet wide with 18-inch letters, and a lit flame logo 5.49 feet wide and 6 feet tall.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and a lit logo"
      ],
      [
        "Number of signs",
        "Three"
      ],
      [
        "Letter height",
        "18 in"
      ],
      [
        "Mounting",
        "Wireways, painted to match each wall"
      ],
      [
        "Location",
        "Missouri City, TX"
      ]
    ],
    "signs": [
      [
        "Sign A",
        "Front-lit channel letters",
        "23.93 ft by 1.5 ft",
        "35.89 sq ft"
      ],
      [
        "Sign B",
        "Front-lit channel letters, second wall",
        "23.93 ft by 1.5 ft",
        "35.89 sq ft"
      ],
      [
        "Sign C",
        "Lit flame logo",
        "5.49 ft by 6 ft",
        "32.94 sq ft"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in 7328 translucent white acrylic"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway colour, signs A and B",
        "Painted Sherwin-Williams SW 7516 Kestrel White"
      ],
      [
        "Wireway depth",
        "2 in"
      ],
      [
        "Wireway height, signs A and B",
        "7.2 in"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Missouri City."
  },
  "parkerjoe": {
    "service": "channel-letters",
    "drawn": "June 2026",
    "summary": "ParkerJoe in Sugar Land has non-lit channel letters 4 inches thick, mounted on spacers, with a 1-inch laser-cut tagline. The sign is 307 inches wide and 41 inches tall, 87.21 square feet, and the name is in 31-inch letters.",
    "facts": [
      [
        "Sign type",
        "Non-lit channel letters with a laser-cut tagline"
      ],
      [
        "Overall size",
        "307 in wide by 41 in tall"
      ],
      [
        "Sign area",
        "87.21 square feet"
      ],
      [
        "Letter height",
        "31 in for PARKERJOE and 8.5 in for the tagline"
      ],
      [
        "Mounting",
        "On spacers"
      ],
      [
        "Location",
        "Sugar Land, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic"
      ],
      [
        "Face colour",
        "Black acrylic"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "Letter depth",
        "4 in thick channel letters"
      ],
      [
        "Tagline letters",
        "1 in laser-cut black letters"
      ],
      [
        "Screws",
        "3/8 in x 3 in screws"
      ]
    ],
    "story": [
      "The store is in a shopping centre, so we installed at night and scheduled it with mall management. The letters are not lit, so the crew did not need access inside the store.",
      "A tropical storm in the week of 23 July 2026 pushed the install back, because the wall was painted as part of the job and had to be dry first. The sign was up by the morning of 29 July."
    ]
  },
  "peach-cobbler-factory": {
    "service": "channel-letters",
    "drawn": "April 2026",
    "summary": "The Peach Cobbler Factory in Webster has three lines of front-lit channel letters with a leaf logo, mounted to a backer. The sign is 161 inches wide and 52 inches tall, 58.13 square feet.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and logo on a backer"
      ],
      [
        "Overall size",
        "161 in wide by 52 in tall"
      ],
      [
        "Sign area",
        "58.13 square feet"
      ],
      [
        "Letter height",
        "15 in for PEACH COBBLER and 11 in for the other two lines"
      ],
      [
        "Mounting",
        "Backer panel"
      ],
      [
        "Location",
        "Webster, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Letter depth",
        "4 in channel letters"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Backer",
        "Backer plate; the channel letters are flush mounted to it"
      ],
      [
        "Fixing to the building",
        "Typical 3 in concrete screws with plastic sleeves"
      ],
      [
        "Screws",
        "3/8 in x 3 in screws"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Webster."
  },
  "platinum-pools": {
    "service": "channel-letters",
    "drawn": "August 2026",
    "summary": "Platinum Pools in Tomball has two matching logo signs, each 216 inches wide and 78 inches tall, 117 square feet. The letters are lit from the front and from behind, and each one is mounted on standoffs.",
    "facts": [
      [
        "Sign type",
        "Logo and channel letters lit from the front and from behind"
      ],
      [
        "Number of signs",
        "Two matching signs"
      ],
      [
        "Size of each sign",
        "216 in wide by 78 in tall"
      ],
      [
        "Area of each sign",
        "117 square feet"
      ],
      [
        "Letter height",
        "20.5 in for PLATINUM and 32.5 in for POOLS"
      ],
      [
        "Mounting",
        "Standoffs"
      ],
      [
        "Location",
        "Tomball, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in white"
      ],
      [
        "Face vinyl / print colour",
        "PMS 308C"
      ],
      [
        "LED colour temperature",
        "6400K"
      ],
      [
        "Returns",
        ".040 aluminum, painted black"
      ],
      [
        "Backs",
        ".050 aluminum"
      ],
      [
        "Standoffs",
        "Spacers behind the letters"
      ],
      [
        "Fasteners",
        "Existing wall construction to be verified in the field; fasteners must reach structural backing"
      ],
      [
        "Wall penetrations",
        "All sealed"
      ]
    ],
    "electrical": [
      [
        "Primary connected load",
        "1.40 amps at 120VAC, 60Hz"
      ],
      [
        "Secondary load",
        "12VDC, 6.0 amps"
      ],
      [
        "Total connected LED load",
        "72 watts"
      ],
      [
        "Total power supply capacity",
        "120 watts"
      ],
      [
        "Power supplies",
        "Two 60-watt, 120VAC input / 12VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120VAC circuit"
      ]
    ],
    "story": [
      "The office was a new build and needed its sign up before it could open. One sign goes over the front doors, facing the road, and the other on the side, facing the company's pool display park.",
      "The letters are mounted one by one, not on a raceway, and a full-size paper pattern sets the spacing. Install was moved a week to get a dry weather window, and the first sign went up on 6 November 2026."
    ]
  },
  "slick-city-action-park": {
    "service": "channel-letters",
    "drawn": "December 2025",
    "summary": "Slick City Action Park in Webster has a storefront sign 31 feet wide and 15.98 feet tall, which the permit drawing gives as 495.38 square feet. The logo is 7.8 feet tall and the SLICK CITY letters are 3.3 feet tall, all front-lit and mounted flush to the wall.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and logo"
      ],
      [
        "Overall size",
        "31 ft wide by 15.98 ft tall"
      ],
      [
        "Sign area",
        "495.38 square feet"
      ],
      [
        "Letter height",
        "3.3 ft for SLICK CITY and 1.8 ft for ACTION PARK"
      ],
      [
        "Logo height",
        "7.8 ft"
      ],
      [
        "Mounting",
        "Flush to the wall"
      ],
      [
        "Also on this job",
        "Tenant panels on the centre's pylon sign"
      ],
      [
        "Location",
        "Webster, TX"
      ]
    ],
    "specs": [
      [
        "Wall sign: faces",
        "3/16 in 7328 white plexiglass with 3M vinyl"
      ],
      [
        "Wall sign: mounting",
        "Mounted individually to the wall using 3/8 in by 6 in fasteners, per code"
      ],
      [
        "Wall sign: edge trim",
        "1 in charcoal Jewelite"
      ],
      [
        "Wall sign: bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED low voltage power supply"
      ],
      [
        "Power supply rating",
        "60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Webster.",
    "story": [
      "First contact was in October 2025, and the customer visited our shop that month before choosing the sign. The agreement, covering the storefront sign and the pylon panels, was signed on 26 December.",
      "The permit was approved on 22 January 2026 and production started straight away. The yellow was matched to the brand's own colour codes, and a sample was shown lit and unlit before the faces were made.",
      "Install was timed with the general contractor, who painted the wall behind the sign first. The storefront sign and the pylon panels went up on 31 March 2026."
    ]
  },
  "ss-perfumes": {
    "service": "channel-letters",
    "drawn": "December 2025",
    "summary": "S.S. Perfumes in Baytown has the same sign on the front and the side of the store: front-lit channel letters over a tagline panel, on a wireway. Each is 10.79 feet wide and 5.5 feet tall, 59.34 square feet, with 22.3-inch letters.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters with a tagline panel"
      ],
      [
        "Number of signs",
        "Two, front and side"
      ],
      [
        "Size of each sign",
        "10.79 ft wide by 5.5 ft tall"
      ],
      [
        "Area of each sign",
        "59.34 square feet"
      ],
      [
        "Letter height",
        "22.3 in"
      ],
      [
        "Mounting",
        "Wireway"
      ],
      [
        "Location",
        "Baytown, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway",
        "Painted to match the facade colour"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ],
    "story": [
      "The first call came on 12 November 2025 and mockups went out the next day.",
      "The permit took about three weeks over Thanksgiving and was approved on 10 December. Production started the same week.",
      "The store was opening in January, so the signs had to be up before the new year. Our crew was on site on 31 December 2025, seven weeks after the first call. Door vinyl with the logo and opening hours was part of the job."
    ]
  },
  "stf-houston": {
    "service": "channel-letters",
    "drawn": "December 2025",
    "summary": "STF Houston in Sugar Land has a round logo above front-lit channel letters, on brown wireways. The sign is 10.7 feet wide and 3.41 feet tall, and the drawing gives the area as 33.59 square feet.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and round logo"
      ],
      [
        "Overall size",
        "10.7 ft wide by 3.41 ft tall"
      ],
      [
        "Sign area",
        "33.59 square feet"
      ],
      [
        "Letter height",
        "15 in"
      ],
      [
        "Logo height",
        "20 in"
      ],
      [
        "Mounting",
        "Wireways"
      ],
      [
        "Location",
        "Sugar Land, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway finish",
        "Brown"
      ],
      [
        "Wireway size",
        "6 in brown wireway behind the logo and behind the letters"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  },
  "town-square-socialhouse": {
    "service": "channel-letters",
    "drawn": "August 2026",
    "summary": "Town Square Socialhouse in Houston has a lit checkerboard logo box above face-lit channel letters on the entry tower, 192.5 inches wide and 91 inches tall. A second set is on the side of the building, and halo-lit letters for the tagline run along the entry canopy.",
    "facts": [
      [
        "Sign type",
        "Lit logo box, face-lit channel letters and halo-lit canopy letters"
      ],
      [
        "Number of signs",
        "Two wall signs and one line of canopy letters"
      ],
      [
        "Logo box",
        "43 in by 43 in"
      ],
      [
        "Letter height, tower sign",
        "18 in for TOWN SQUARE and 15.5 in for SOCIALHOUSE"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "signs": [
      [
        "Entry tower",
        "Logo box and face-lit letters",
        "192.5 in by 91 in",
        "Not printed"
      ],
      [
        "Entry canopy",
        "Halo-lit letters, 9 in tall",
        "152 in by 9 in",
        "Not printed"
      ],
      [
        "Side elevation",
        "Logo box and face-lit letters",
        "145.5 in by 82.5 in",
        "Not printed"
      ]
    ],
    "specs": [
      [
        "Logo lightbox face",
        "3/16 in white acrylic"
      ],
      [
        "Logo lightbox back",
        ".063 aluminum Dibond"
      ],
      [
        "Logo lightbox trim cap",
        "1 in black trim cap"
      ],
      [
        "Logo lightbox LED colour",
        "White LEDs"
      ],
      [
        "Logo lightbox mounting",
        "Direct mounted"
      ],
      [
        "Face-lit letters: faces",
        "3/16 in white acrylic"
      ],
      [
        "Face-lit letters: backs",
        ".063 aluminum Dibond"
      ],
      [
        "Face-lit letters: trim cap",
        "1 in black trim cap"
      ],
      [
        "Face-lit letters: LED colour",
        "White LEDs"
      ],
      [
        "Face-lit letters: mounting",
        "Direct mounted"
      ],
      [
        "Halo-lit canopy letters: backs",
        "Clear acrylic"
      ]
    ],
    "electrical": [
      [
        "Primary load",
        "1.40 amps at 120VAC, 60Hz"
      ],
      [
        "Secondary load",
        "12VDC, 6.0 amps"
      ],
      [
        "LED load",
        "72 watts total connected"
      ],
      [
        "Power supply capacity",
        "120 watts total"
      ],
      [
        "Power supply",
        "Two 60-watt, 120VAC input / 12VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120VAC circuit"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "tt-food-mart": {
    "service": "channel-letters",
    "drawn": "July 2026",
    "summary": "T&T Food Mart in Houston has a round logo and front-lit channel letters on a raceway, 208 inches wide and 36 inches tall, 52 square feet. The 22-inch letters carry Tomato Red translucent vinyl.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters and round logo"
      ],
      [
        "Overall size",
        "208 in wide by 36 in tall"
      ],
      [
        "Sign area",
        "52 square feet"
      ],
      [
        "Letter height",
        "22 in"
      ],
      [
        "Mounting",
        "Raceway"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Letter depth",
        "4 in channel letter"
      ],
      [
        "Backs",
        "Black Dibond"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Raceway",
        "7 in x 2 in raceway"
      ],
      [
        "Vinyl",
        "Tomato Red, Metamark T Series"
      ],
      [
        "Screws",
        "3/8 in x 3 in screws"
      ],
      [
        "Fastening",
        "Existing wall construction to be verified in field; fasteners to penetrate into structural backing"
      ],
      [
        "Sealing",
        "Seal all wall penetrations"
      ]
    ],
    "electrical": [
      [
        "Primary connected load",
        "1.40 amps at 120 VAC, 60 Hz"
      ],
      [
        "Secondary load",
        "12 VDC, 6.0 amps"
      ],
      [
        "Total LED load",
        "72 watts"
      ],
      [
        "Power supply capacity",
        "120 watts"
      ],
      [
        "Power supplies",
        "Two 60-watt, 120 VAC input / 12 VDC output, UL-listed Class 2 LED power supplies"
      ],
      [
        "Branch circuit",
        "Existing dedicated 20-amp, 120 VAC circuit"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "turnberry-corner": {
    "service": "channel-letters",
    "drawn": "August 2026",
    "summary": "Turnberry Corner in Brookshire has the same back-lit channel letters on two sides of the building. Each sign is 208 inches wide and 65 inches tall with 23-inch letters, mounted off the wall on spacers.",
    "facts": [
      [
        "Sign type",
        "Back-lit channel letters"
      ],
      [
        "Number of signs",
        "Two, on two elevations"
      ],
      [
        "Size of each sign",
        "208 in wide by 65 in tall"
      ],
      [
        "Letter height",
        "23 in"
      ],
      [
        "Mounting",
        "On spacers"
      ],
      [
        "Location",
        "Brookshire, TX"
      ]
    ],
    "specs": [
      [
        "Letter depth",
        "1.5 in exterior channel letters"
      ],
      [
        "Spacers",
        "Letters stand off the wall on spacers"
      ],
      [
        "Letter material",
        "Stainless steel"
      ],
      [
        "Studs",
        "M4 x 100mm studs"
      ],
      [
        "Rivets",
        "M6 x 20mm rivets"
      ],
      [
        "LED",
        "LED strip or LED modules"
      ]
    ]
  },
  "ur-beauty-barber": {
    "service": "channel-letters",
    "drawn": "May 2026",
    "summary": "UR Beauty & Barber Academy in Houston has front-lit channel letters on a wireway above a lit box sign for the second line. The sign is 12 feet wide and 2.94 feet tall, 35.28 square feet.",
    "facts": [
      [
        "Sign type",
        "Front-lit channel letters over a box sign"
      ],
      [
        "Overall size",
        "12 ft wide by 2.94 ft tall"
      ],
      [
        "Sign area",
        "35.28 square feet"
      ],
      [
        "Letter height",
        "1.32 ft"
      ],
      [
        "Box sign width",
        "7.58 ft"
      ],
      [
        "Mounting",
        "Wireway"
      ],
      [
        "Location",
        "Houston, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4 in depth"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Wireway",
        "6 in wireway behind the letters"
      ],
      [
        "Box sign mounting",
        "Cloud (box) sign flush mounted to the wall"
      ],
      [
        "Box sign screws",
        "3/8 in by 3 in screws"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Primary",
        "120V AC, single phase, 60Hz, 2.1A input load"
      ],
      [
        "Secondary",
        "12V DC LED illumination, 180W total connected LED load"
      ],
      [
        "Drivers",
        "UL-listed Class 2 LED drivers, quantity as required"
      ],
      [
        "Disconnect",
        "Sign disconnect per NEC Article 600"
      ],
      [
        "Final connection",
        "By a licensed electrician"
      ]
    ],
    "permit": "The sign permit for this job went through the City of Houston."
  },
  "xo-books": {
    "service": "channel-letters",
    "drawn": "June 2026",
    "summary": "X&O Books in Cypress has face-lit channel letters on aluminum backplates, mounted on a raceway. The sign is 89 inches wide and 60 inches tall, 37.08 square feet, with 23.5-inch letters on each row.",
    "facts": [
      [
        "Sign type",
        "Face-lit channel letters on backplates"
      ],
      [
        "Overall size",
        "89 in wide by 60 in tall"
      ],
      [
        "Sign area",
        "37.08 square feet"
      ],
      [
        "Letter height",
        "23.5 in on each row"
      ],
      [
        "Mounting",
        "Aluminum backplates on a raceway"
      ],
      [
        "Location",
        "Cypress, TX"
      ]
    ],
    "specs": [
      [
        "Faces",
        "3/16 in acrylic with translucent vinyl applied to the face"
      ],
      [
        "Trim cap",
        "Black 1 in aluminum"
      ],
      [
        "Returns",
        "Black aluminum, 4.5 in depth"
      ],
      [
        "Letter depth",
        "4.5 in channel letters"
      ],
      [
        "Backs",
        "Black aluminum"
      ],
      [
        "LED colour",
        "White"
      ],
      [
        "Backer plate",
        "Approximately .25 in backer plate"
      ],
      [
        "Raceway",
        "7 in raceway behind each row"
      ],
      [
        "Wireway finish",
        "Painted to match the facade colour"
      ],
      [
        "Screws",
        "3/8 in x 3 in screws"
      ],
      [
        "Bolts",
        "Minimum of 3 per letter piece, non-corrosive, 3/8 in by 6 in"
      ]
    ],
    "electrical": [
      [
        "Power supply",
        "LED power supply, 60 watts input, 12 volts output, with disconnect switch"
      ],
      [
        "Power supplies",
        "UL-listed Class 2 LED drivers, quantity as required"
      ],
      [
        "Disconnect",
        "Sign disconnect per NEC Article 600"
      ],
      [
        "Final connection",
        "Final electrical connection by a licensed electrician"
      ],
      [
        "Electrical whip",
        "6 ft"
      ]
    ]
  }
};

export function getCase(id) {
  return CASES[id] || null;
}

export function getCaseSlugs() {
  return Object.keys(CASES);
}

// Page heading: "Zesty Cleaners: illuminated pylon cabinet in Cypress, TX".
// Sign types are stored in title case; lower them for a sentence, keeping the
// words that are names or acronyms.
const KEEP = new Set(["LED", "Texas", "MDO", "ADA"]);
export function caseHeading(job) {
  const type = job.signType
    .replace(/&/g, "and")
    .split(" ")
    .map((w) => (KEEP.has(w.replace(/[^A-Za-z]/g, "")) ? w : w.toLowerCase()))
    .join(" ");
  return `${job.title}: ${type} in ${job.location}`;
}

export default CASES;
