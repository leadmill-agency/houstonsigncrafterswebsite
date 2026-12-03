import { BUSINESS } from "@/data/business";

// Rating + verifiable differentiators. No stock check-icons — just stars and
// uppercase labels split by hairline dividers (reads like a shop's credentials).
// `points` overrides the default list so a tight spot (the hero) can show two
// or three items that fit on one line instead of wrapping onto a second line
// that starts with a stray divider.
export default function TrustBar({ tone = "light", className = "", points }) {
  const { reviews, trustPoints } = BUSINESS;
  const isDark = tone === "dark";
  const text = isDark ? "text-white" : "text-ink";
  const sub = isDark ? "text-white/60" : "text-steel";
  const rule = isDark ? "bg-white/25" : "bg-fog";
  const list = points ?? trustPoints;

  const items = [
    ...(reviews?.rating
      ? [
          <span key="rating" className="inline-flex items-center gap-2 whitespace-nowrap">
            <Stars rating={reviews.rating} />
            <span className="font-display font-semibold tabular-nums">{reviews.rating.toFixed(1)}</span>
            <span className={sub}>· {reviews.count} reviews</span>
          </span>,
        ]
      : []),
    ...list.map((p) => (
      <span key={p} className="whitespace-nowrap text-sm font-semibold">
        {p}
      </span>
    )),
  ];

  // Phones (owner 2026-12-02, from a screenshot of his own phone): three items
  // wrapped two-and-one, leaving "Built in Houston" stranded on its own line. So
  // on phones the rating takes the first line by itself and the facts share the
  // second. With two facts or fewer they fit one line, so the divider between
  // them shows on phones too; longer lists keep it hidden there, because a
  // wrapped line would start with a stray divider.
  const hasRating = Boolean(reviews?.rating);
  const ruleOnPhones = list.length <= 2;
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm ${text} ${className}`}>
      {items.map((node, i) => {
        const firstFact = hasRating && i === 1;
        const showRule = i > 0;
        const ruleCls = ruleOnPhones && !firstFact ? "inline-block" : "hidden sm:inline-block";
        return (
          <span key={i} className={`inline-flex items-center gap-4 ${hasRating && i === 0 ? "basis-full sm:basis-auto" : ""}`}>
            {showRule && <span className={`h-3 w-px ${ruleCls} ${rule}`} aria-hidden="true" />}
            {node}
          </span>
        );
      })}
    </div>
  );
}

function Stars({ rating }) {
  const full = Math.round(rating);
  return (
    <span className="inline-flex" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill={i < full ? "#1e64e6" : "none"} stroke="#1e64e6" strokeWidth="1.5">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}
