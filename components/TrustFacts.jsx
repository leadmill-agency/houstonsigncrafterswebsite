import { CREDENTIALS } from "@/data/business";

// The checkable facts about the company, as a plain row of short labels:
// licensed, bonded and insured, own lifts and cranes, UL, own crew, warranty.
// Source of truth is CREDENTIALS in data/business.js. `tone="dark"` for use
// on navy heroes; `limit` trims the list where space is tight.
export default function TrustFacts({ tone = "light", limit, className = "" }) {
  const points = limit ? CREDENTIALS.points.slice(0, limit) : CREDENTIALS.points;
  const text = tone === "dark" ? "text-white/80" : "text-ink";
  const dot = tone === "dark" ? "bg-white/60" : "bg-ink";
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
      {points.map((p) => (
        <li key={p} className={`inline-flex items-center gap-2.5 text-sm font-semibold ${text}`}>
          <span className={`h-2 w-2 flex-shrink-0 ${dot}`} aria-hidden="true" />
          {p}
        </li>
      ))}
    </ul>
  );
}
