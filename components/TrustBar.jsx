import { BUSINESS } from "@/data/business";

// Rating + verifiable differentiators. No stock check-icons — just stars and
// uppercase labels split by hairline dividers (reads like a shop's credentials).
// `points` overrides the default list so a tight spot (the hero) can show two
// or three items that fit on one line instead of wrapping onto a second line
// that starts with a stray divider.
export default function TrustBar({ tone = "light", className = "", points, oneLine = false }) {
  const { reviews, trustPoints } = BUSINESS;
  const isDark = tone === "dark";
  const text = isDark ? "text-white" : "text-ink";
  const sub = isDark ? "text-white/60" : "text-steel";
  const rule = isDark ? "bg-white/25" : "bg-fog";
  const list = points ?? trustPoints;

  // `oneLine` (homepage hero; owner 2026-12-02, from a screenshot of his phone:
  // "it should be one line instead of two stacked lines"): the rating and the
  // facts stay on a single line on phones too. Below `sm` the type scales with
  // the screen width (about 11px on a 390px phone, 9px on a 320px one) and the
  // stars and gaps are sized in em, so the row always fits and never wraps. Only pass it
  // with two short facts; more will not fit a phone.
  const items = [
    ...(reviews?.rating
      ? [
          <span key="rating" className={`inline-flex items-center whitespace-nowrap ${oneLine ? "gap-[0.4em] sm:gap-2" : "gap-2"}`}>
            <Stars rating={reviews.rating} small={oneLine} />
            <span className="font-display font-semibold tabular-nums">{reviews.rating.toFixed(1)}</span>
            <span className={sub}>· {reviews.count} reviews</span>
          </span>,
        ]
      : []),
    ...list.map((p) => (
      <span key={p} className={`whitespace-nowrap font-semibold ${oneLine ? "" : "text-sm"}`}>
        {p}
      </span>
    )),
  ];

  if (oneLine) {
    return (
      <div className={`flex flex-nowrap items-center gap-x-[0.5em] text-[clamp(9px,2.9vw,12px)] sm:gap-x-4 sm:text-sm ${text} ${className}`}>
        {items.map((node, i) => (
          <span key={i} className="inline-flex items-center gap-[0.5em] sm:gap-4">
            {i > 0 && <span className={`inline-block h-3 w-px ${rule}`} aria-hidden="true" />}
            {node}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm ${text} ${className}`}>
      {items.map((node, i) => (
        <span key={i} className="inline-flex items-center gap-4">
          {i > 0 && <span className={`hidden h-3 w-px sm:inline-block ${rule}`} aria-hidden="true" />}
          {node}
        </span>
      ))}
    </div>
  );
}

function Stars({ rating, small = false }) {
  const full = Math.round(rating);
  return (
    <span className="inline-flex" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={small ? "h-[1.05em] w-[1.05em] sm:h-4 sm:w-4" : "h-4 w-4"} fill={i < full ? "#1e64e6" : "none"} stroke="#1e64e6" strokeWidth="1.5">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}
