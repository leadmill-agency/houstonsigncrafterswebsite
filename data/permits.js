// Sign permit facts by jurisdiction. Shared by app/sign-permits/page.jsx (the
// full page) and app/tools/sign-permit-finder (the picker tool). EVERY fact
// below was read from the official government/covenant source on 2026-08-23.
// Do not add claims that aren't in the cited sources (house rule). Only
// Houston + Harris County publish processing times; none are stated for the
// others on purpose.

export const JURISDICTIONS = [
  {
    id: "houston",
    name: "City of Houston",
    authority: "Sign Administration (Houston Public Works) via the Houston Permitting Center",
    facts: [
      "Signs are governed by Chapter 46 of the City of Houston Building Code. Erecting, reconstructing, altering, relocating, or using a sign requires a written permit from the Sign Administrator (Sec. 4605(a)), with limited exceptions.",
      "Most sign permits are issued only to licensed sign contractors. Owners can self-permit only certain small non-electrical signs (ground signs up to 60 sq ft and 8 ft tall, or wall signs up to 16 ft above grade).",
      "Scenic and historic districts add review: designated scenic rights-of-way have their own rules, and in historic districts the Planning Department requires a Certificate of Appropriateness for exterior changes, including signs.",
      "The city's stated processing time is 4–11 business days, with fees starting around $69 plus per-square-foot charges over 32 sq ft.",
    ],
    links: [
      { label: "Sign Administration", url: "https://www.houstonpermittingcenter.org/building-code-enforcement/sign-administration" },
      { label: "Houston Sign Code (Ch. 46, PDF)", url: "https://www.houstonpermittingcenter.org/media/5591/download" },
      { label: "On-Premise Sign Permit Application (PDF)", url: "https://www.houstonpermittingcenter.org/media/6006/download" },
      { label: "Fees & processing times", url: "https://www.houstonpermittingcenter.org/hpwcode1112" },
    ],
  },
  {
    id: "katy",
    name: "City of Katy",
    authority: "Permit and Building Services Division (applications via the Civic Access portal)",
    facts: [
      "Katy's sign rules live in Article 3.06 (\"Signs\") of the city's Code of Ordinances; the city has adopted the 2021 International Building Codes and 2023 National Electrical Code.",
      "Applications, plan submittal, payment, and inspections all run through Katy's online Civic Access portal.",
    ],
    links: [
      { label: "Permits & Building Services", url: "https://www.cityofkaty.com/government/city-departments/permits-building" },
      { label: "Sign Permit Application (PDF)", url: "https://www.cityofkaty.com/home/showpublisheddocument/9803/638847981559670000" },
    ],
  },
  {
    id: "sugar-land",
    name: "City of Sugar Land",
    authority: "Permits & Inspections; sign rules in Development Code Chapter 4 (Planning & Development Services)",
    facts: [
      "Placing, erecting, replacing, or altering a monument sign requires a sign permit first; repainting or changing only the letters/message does not. Monument-sign permits are valid 180 days.",
      "Sugar Land prohibits several sign types outright, including electronic signs, revolving or moving signs, and portable signs.",
      "Monument sizes are capped by district (36 sq ft/4 ft in residential, 60 sq ft/6 ft nonresidential, 100 sq ft/10 ft with US-59 frontage), with setback and spacing rules.",
      "One temporary unlighted freestanding sign (up to 32 sq ft, 10 ft) is allowed without a permit for up to 75 days per calendar year.",
    ],
    links: [
      { label: "Permits & Inspections", url: "https://www.sugarlandtx.gov/2362/Permits-Inspections" },
      { label: "Sign Regulations: key excerpts (PDF)", url: "https://www.sugarlandtx.gov/DocumentCenter/View/32599/FINAL_SIGN-REG_DEC2023" },
    ],
  },
  {
    id: "the-woodlands",
    name: "The Woodlands Township",
    authority: "Covenant Administration / Development Standards Committee (covenant review, not a city permit office)",
    facts: [
      "The Woodlands works differently: it's covenant (deed-restriction) review. The Commercial Planning and Design Standards cover signage, and all exterior improvements must be approved by the appropriate Plan Review Committee before construction begins.",
      "Applications go through the Township's Civic Access portal; the Development Standards Committee oversees commercial projects.",
    ],
    links: [
      { label: "Covenant Administration", url: "https://www.thewoodlandstownship-tx.gov/Departments/Covenant-Administration" },
      { label: "Commercial Planning & Design Standards (PDF)", url: "https://www.thewoodlandstownship-tx.gov/files/sharedassets/main/v/2/covenant-administration/documents/commercial-planning-and-design-standards-aug-2026-recorded.pdf" },
    ],
  },
  {
    id: "pearland",
    name: "City of Pearland",
    authority: "Community Development, Planning Division",
    facts: [
      "A sign permit is required before erecting, installing, or modifying any sign, under the Sign Ordinance (Chapter 4, Division 5).",
      "All permanent signs requiring a permit must have their design certified by a professional engineer for structural integrity.",
      "New tenants and name changes need an approved Operating Certificate or Certificate of Occupancy first, and a Business Registration must be on file for the address.",
    ],
    links: [
      { label: "Permits (sign permits go through the Cityworks portal)", url: "https://www.pearlandtx.gov/departments/community-development/permits" },
      { label: "Sign Permit Checklist (PDF)", url: "https://www.pearlandtx.gov/home/showpublisheddocument/35339/638725565375330000" },
    ],
  },
  {
    id: "pasadena",
    name: "City of Pasadena",
    authority: "Permit Department",
    facts: [
      "The sign permit application requires a licensed sign contractor's number and signature, and illuminated signs need a separate electrical permit pulled by a licensed electrical or sign electrical contractor.",
      "Pylon and monument signs need a scaled site plan, structural design per the City Building Code, electrical design per the City Electrical Code, an elevation drawing, and landscaping around the sign per city ordinance.",
      "All foundations must be inspected before concrete is poured.",
    ],
    links: [
      { label: "Permits & Licenses", url: "https://www.pasadenatx.gov/399/Permits-Licenses" },
      { label: "Sign Installation Permit Application (PDF)", url: "https://www.pasadenatx.gov/DocumentCenter/View/1045/Sign-Installation-Permit-Application-PDF" },
    ],
  },
  {
    id: "harris-county",
    name: "Spring & Cypress (unincorporated Harris County)",
    authority: "Harris County Engineering Department, Permits Division, Sign Permitting Group",
    facts: [
      "Yes, the county itself permits signs: permits are required before placing on-premise signs in unincorporated Harris County, which covers most of Spring and Cypress.",
      "New off-premise signage (billboards) is prohibited countywide.",
      "Banners over 40 sq ft need a permit; up to 5 on-premise signs can be permitted per business address; ground signs 30 ft or taller need engineer-sealed foundation drawings and a hole inspection.",
      "The county's stated plan-review time is 3–5 business days; permits are valid 180 days and all signs are inspected.",
    ],
    links: [
      { label: "Harris County sign permits", url: "https://oce.harriscountytx.gov/Services/Permits/Permits-A-to-Z/Signs-Extra-Territorial-Jurisdiction-Scenic-Toll-Roads" },
      { label: "Sign Permit Checklist (PDF)", url: "https://oce.harriscountytx.gov/Portals/43/Documents/Permits/Sign_flyer_chklst_201706.pdf" },
    ],
  },
];

// Stated review time per jurisdiction, the same two figures the permits page
// table shows. Anything not listed here is "Not published".
const REVIEW_TIMES = {
  houston: "4 to 11 business days",
  "harris-county": "3 to 5 business days",
};

export function reviewTime(id) {
  return REVIEW_TIMES[id] || "Not published";
}

// The cities and areas the permits page names, each mapped to the jurisdiction
// the page puts it under. Do not add a place the permits page does not cover.
export const PERMIT_PLACES = [
  { value: "houston", label: "Houston (City of Houston)", jurisdiction: "houston" },
  { value: "katy", label: "Katy", jurisdiction: "katy" },
  { value: "sugar-land", label: "Sugar Land", jurisdiction: "sugar-land" },
  { value: "the-woodlands", label: "The Woodlands", jurisdiction: "the-woodlands" },
  { value: "pearland", label: "Pearland", jurisdiction: "pearland" },
  { value: "pasadena", label: "Pasadena", jurisdiction: "pasadena" },
  { value: "spring", label: "Spring (unincorporated Harris County)", jurisdiction: "harris-county" },
  { value: "cypress", label: "Cypress (unincorporated Harris County)", jurisdiction: "harris-county" },
  { value: "unincorporated-harris-county", label: "Other unincorporated Harris County", jurisdiction: "harris-county" },
];
