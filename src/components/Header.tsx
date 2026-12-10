"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, phoneDisplay, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold" onClick={() => setOpen(false)}>
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <circle cx="15" cy="15" r="15" fill="#ffd66b" />
            <path d="M8 19c3-8 6-8 7-4s4 4 7-4" fill="none" stroke="#0e2a33" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium text-[#d5e8e6] lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-white">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phone}`}
            className="hidden min-h-11 items-center rounded-full bg-sun px-5 text-sm font-semibold text-ink sm:inline-flex"
          >
            Call {phoneDisplay}
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-white/30 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/15 px-4 pb-5 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-[#d5e8e6]">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={`tel:${site.phone}`} className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-sun font-semibold text-ink">
            Call {phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
