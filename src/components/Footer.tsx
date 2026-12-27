import { ArrowUpRight } from 'lucide-react';
import {
  NAV_ITEMS,
  OFFICIAL_INCUBATION_URL,
  PageId,
} from '../data/portfolioData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#D4B062]/20 bg-[#050C1B] text-[#F2EFE9]">
      {/* Upper quiet site index */}
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer font-display text-3xl font-semibold tracking-wide text-[#F5F2EB] transition-colors hover:text-[#E5CB85]"
            >
              Indrajit Ghorpade
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A8B2C5]">
              Leadership, technology, and entrepreneurship—committed to principled
              execution and enduring institutional impact.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4B062]">
              Portfolio
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="cursor-pointer text-[#C8CDD8] transition-colors hover:text-[#E5CB85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer text-[#C8CDD8] transition-colors hover:text-[#E5CB85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062]"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4B062]">
              Location
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#C8CDD8]">
              Pune, Maharashtra, India
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 border-b border-[#D4B062]/50 pb-0.5 text-sm font-medium text-[#E5CB85] transition-colors hover:border-[#F2E0AD] hover:text-[#F2E0AD]"
            >
              Send an Inquiry
            </button>
          </div>
        </div>
      </div>

      {/* Section 17: Website Design & Development Credits — visible on every page */}
      <div className="border-t border-[#D4B062]/20 bg-gradient-to-b from-[#071226] via-[#061022] to-[#040914]">
        <div className="mx-auto max-w-4xl px-6 py-14 text-center lg:px-8 lg:py-16">
          {/* Decorative hairline ornament */}
          <div className="mx-auto mb-7 flex max-w-xs items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4B062]/60" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#D4B062]/80" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4B062]/60" />
          </div>

          {/* Exact required kicker line */}
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#D4B062] sm:text-xs">
            A DIGITAL PRESENCE OF EXCELLENCE
          </p>

          {/* Exact required credit title */}
          <h2 className="mt-5 font-sans text-sm font-medium tracking-[0.06em] text-[#E8DFC9] sm:text-base">
            Designed &amp; Developed by
          </h2>

          {/* Prominent clickable DYPCOEI Incubation Centre link */}
          <div className="mt-2">
            <a
              href={OFFICIAL_INCUBATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit the official DYPCOEI Incubation Centre website (opens in a new tab)"
              className="gold-credit-link group inline-flex items-center justify-center gap-2 font-display text-3xl font-semibold tracking-[0.02em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062] focus-visible:ring-offset-4 focus-visible:ring-offset-[#061022] sm:text-4xl lg:text-[2.65rem]"
            >
              <span className="border-b border-[#D4B062]/35 pb-0.5 transition-colors group-hover:border-[#F2E0AD]">
                DYPCOEI Incubation Centre
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[#D4B062]/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2E0AD] sm:h-6 sm:w-6"
              />
            </a>
          </div>

          {/* Exact required tagline */}
          <p className="mt-4 text-xs font-medium tracking-[0.16em] text-[#CBB582] sm:text-sm">
            Innovation <span aria-hidden="true" className="mx-1.5 text-[#D4B062]">•</span> Technology{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#D4B062]">•</span> Entrepreneurship
          </p>

          {/* Hairline divider before copyright */}
          <div
            className="mx-auto my-8 h-px max-w-md bg-gradient-to-r from-transparent via-[#D4B062]/30 to-transparent"
            aria-hidden="true"
          />

          {/* Exact required copyright notice */}
          <p className="tabular-nums text-xs tracking-[0.04em] text-[#9EA9BE]">
            &copy; 2026 Indrajit Ghorpade. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
