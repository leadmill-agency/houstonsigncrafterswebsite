// Job pages (/portfolio/[slug]). One entry per completed job, keyed by the
// job's id in data/portfolio.js.
//
// Where the facts come from: the permit drawing we prepared for that job
// (Signs/Permits/, read 2026-11-30). Every size, material and electrical note
// below was checked against the drawing text by script before it went in.
// Rules:
//   - Facts only. If the drawing does not say it, it is not here.
//   - No people's names, phone numbers, permit numbers or prices.
//   - `summary` is the lead paragraph and the meta description. Write it by
//     hand, per job; never paste a template sentence across jobs.
//   - `story` is optional and comes from the job's own call and text history.
//     Logistics only (dates, approvals, deadlines). Nothing private.
//   - `service` is the slug of the service page this kind of sign belongs to.

const CASES = {};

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
