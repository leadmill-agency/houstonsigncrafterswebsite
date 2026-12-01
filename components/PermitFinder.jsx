"use client";

import { useState } from "react";
import Link from "next/link";
import FactsTable from "@/components/FactsTable";
import { JURISDICTIONS, PERMIT_PLACES, reviewTime } from "@/data/permits";

// Sign permit finder: a picker over the facts in data/permits.js (the same
// data the /sign-permits page renders). It outputs nothing that is not in that
// file. Every office is in the server-rendered HTML; choosing a place only
// hides the others. No analytics, dataLayer, pixel or lead event fires here,
// on purpose (weekly-aeo RUNBOOK, free tools rule).

// Existing fact text writes ranges with a dash ("4–11"). Show them as words.
const plain = (text) => text.replace(/(\d)–(\d)/g, "$1 to $2");

const LINK = "underline decoration-fog underline-offset-2 hover:decoration-signal";

export default function PermitFinder() {
  const [place, setPlace] = useState("");
  const chosen = PERMIT_PLACES.find((p) => p.value === place);

  return (
    <div>
      <label htmlFor="permit-place" className="block text-base font-semibold text-ink">
        Where is the sign going?
      </label>
      <select
        id="permit-place"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
        className="field mt-2 w-full max-w-md rounded-sm border border-fog bg-white px-3 py-3 text-base text-carbon"
      >
        <option value="">All cities and areas</option>
        {PERMIT_PLACES.map((p) => (
          <option key={p.value} value={p.value}>{p.label}</option>
        ))}
      </select>

      <div aria-live="polite">
        {JURISDICTIONS.map((j) => (
          <section
            key={j.id}
            hidden={Boolean(chosen) && chosen.jurisdiction !== j.id}
            className="mt-10"
          >
            <h2 className="text-2xl font-bold text-ink">{j.name}</h2>
            <FactsTable
              rows={[
                ["Who issues the permit", j.authority],
                ["Stated review time", reviewTime(j.id)],
              ]}
            />
            <ul className="mt-5 space-y-2.5">
              {j.facts.map((f) => (
                <li key={f.slice(0, 40)} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-steel">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 bg-signal" aria-hidden="true" />
                  <span>{plain(f)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-steel">
              Official sources:{" "}
              {j.links.map((l, k) => (
                <span key={l.url}>
                  {k > 0 && " · "}
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {l.label}
                  </a>
                </span>
              ))}
            </p>
            <p className="mt-2 text-sm text-steel">
              <Link href={`/sign-permits#${j.id}`} className={`font-medium text-ink ${LINK}`}>
                Full permit detail for {j.name}
              </Link>
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
