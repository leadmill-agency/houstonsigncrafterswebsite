"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/data/business";
import PhoneLink from "@/components/PhoneLink";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Our Work" },
  { href: "/locations", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  // /contact intentionally not in the nav — it stays linked from the footer
  // and sitemap, which is all crawlers need. The nav CTAs cover the intent.
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Landing pages (/lp/*) are chrome-free for ad conversion — no nav escape routes.
  if (pathname?.startsWith("/lp") || pathname?.startsWith("/proposals")) return null;

  return (
    // On phones the header sticks 32px above the top edge, so the email strip
    // (exactly h-8 there) scrolls away and only the logo bar stays pinned. The
    // strip is still the first thing on every page. From md up both stay pinned.
    // Phone audit 2026-12-02: the two pinned bars plus the call bar were covering
    // 29% of the screen.
    <header className="sticky -top-8 z-50 md:top-0">
      {/* Contact topbar — email only. Removed 2026-10-15 in the critic pass, restored
          2026-10-16 per Rameel: "that actually was high converting for us". Keep it. */}
      <div className="bg-ink text-white">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-center gap-2 px-4 text-[13px] sm:gap-3 sm:px-6 md:h-auto md:py-1.5">
          <span className="text-white/60">Email:</span>
          <a
            href={`mailto:${BUSINESS.email}`}
            className="font-semibold text-white transition-colors hover:text-signal"
          >
            {BUSINESS.email}
          </a>
        </div>
      </div>
      <div className="border-b border-fog bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4 md:h-20 lg:h-24">
            <Link href="/" className="flex items-center" aria-label="Houston Sign Crafters home">
              <Image
                src="/logo-light.png"
                alt="Houston Sign Crafters"
                width={1336}
                height={271}
                priority
                className="h-9 w-auto md:h-12 lg:h-14"
              />
            </Link>

            <nav className="hidden items-center gap-6 text-[15px] font-semibold text-ink lg:flex">
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="whitespace-nowrap transition-colors hover:text-signal-600">
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* One button in the header (owner 2026-10-07: the primary action is a
                phone call). Booking stays one click away as a plain link so the
                fold isn't three competing buttons (design critique 2026-10-08). */}
            <div className="hidden items-center gap-5 md:flex">
              <PhoneLink className="btn btn-slim btn-primary whitespace-nowrap" label="Call Us Now" />
            </div>

            {/* Phones: the call button lives in the pinned header, so a call is one
                tap away on every page and screen (owner: buyers call). */}
            {/* The wrapper does the hiding: .btn sets its own display, which beats md:hidden. */}
            <div className="ml-auto md:hidden">
              <PhoneLink className="btn btn-primary btn-sm whitespace-nowrap" label="Call" />
            </div>
            <button
              className="md:hidden relative inline-flex h-11 w-11 items-center justify-center text-ink transition-transform active:scale-[0.96]"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {/* Both icons stay mounted and cross-fade (opacity + scale + blur)
                  so the swap has an enter AND an exit — no dependency needed. */}
              <MenuIcon path="M3 12h18M3 6h18M3 18h18" visible={!open} />
              <MenuIcon path="M18 6 6 18M6 6l12 12" visible={open} />
            </button>
          </div>
        </div>

        {open && (
          <div className="bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="border-b border-fog py-3 font-semibold text-ink" onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-2">
                <PhoneLink className="btn btn-slim btn-primary w-full" label={`Call Us Now · ${BUSINESS.phone}`} />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

// CTA glyph — same 2px stroke as the menu icon so the icon set reads as one system.
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="btn-arrow">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

// Cross-faded menu glyph. Uses the skill's exact icon-swap values —
// scale 0.25→1, opacity 0→1, blur 4px→0 — on a cubic-bezier(0.2,0,0,1) ease.
function MenuIcon({ path, visible }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="26"
      height="26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="absolute transition-[opacity,scale,filter] duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
      style={{
        opacity: visible ? 1 : 0,
        scale: visible ? "1" : "0.25",
        filter: visible ? "blur(0px)" : "blur(4px)",
      }}
    >
      <path d={path} />
    </svg>
  );
}
