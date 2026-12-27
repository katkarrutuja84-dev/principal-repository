import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PageId } from '../data/portfolioData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4B062]/15 bg-[#050C1B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="cursor-pointer whitespace-nowrap shrink-0 font-display text-2xl font-semibold tracking-wide text-[#F5F2EB] transition-colors hover:text-[#E5CB85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050C1B]"
        >
          Indrajit Ghorpade
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative cursor-pointer whitespace-nowrap shrink-0 py-1 text-sm font-medium tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050C1B] ${
                  isActive
                    ? 'text-[#E5CB85]'
                    : 'text-[#C8CDD8] hover:text-[#F5F2EB]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#D4B062] transition-transform duration-200 origin-left ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden items-center shrink-0 md:flex">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className={`cursor-pointer whitespace-nowrap shrink-0 rounded-sm border px-5 py-2 text-xs font-semibold tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050C1B] ${
              activePage === 'contact'
                ? 'border-[#E5CB85] bg-[#E5CB85] text-[#050C1B]'
                : 'border-[#D4B062]/70 bg-[#D4B062] text-[#050C1B] hover:border-[#F2E0AD] hover:bg-[#E5CB85]'
            }`}
          >
            Contact
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#D4B062]/25 text-[#F5F2EB] transition-colors hover:border-[#D4B062]/60 hover:text-[#E5CB85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062] md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#D4B062]/15 bg-[#081329] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#D4B062]/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-between py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#E5CB85]'
                      : 'text-[#D6DAE4] hover:text-[#F5F2EB]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1 w-4 bg-[#D4B062]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => handleSelect('contact')}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-sm bg-[#D4B062] px-5 py-2.5 text-sm font-semibold text-[#050C1B] transition-colors hover:bg-[#E5CB85]"
              >
                Contact
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
