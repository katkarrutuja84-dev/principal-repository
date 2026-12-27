import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { VENTURES, VentureItem } from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

type FilterCategory = 'All' | 'Innovation' | 'Advisory' | 'Ecosystem';

const FILTERS: FilterCategory[] = ['All', 'Innovation', 'Advisory', 'Ecosystem'];

export function VenturesPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [selectedVenture, setSelectedVenture] = useState<VentureItem | null>(null);

  const visibleVentures =
    activeFilter === 'All'
      ? VENTURES
      : VENTURES.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedVenture(null);
      }
    };
    if (selectedVenture) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [selectedVenture]);

  return (
    <div>
      {/* Page Banner */}
      <section className="border-b border-[#D4B062]/15 bg-[#050C1B] text-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
            Ventures &amp; Initiatives
          </p>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-semibold leading-[1.08]">
            Programs, advisory mandates, and collaborative builds.
          </h1>
        </div>
      </section>

      {/* Filter Bar + Grid */}
      <section className="bg-[#FAF9F6] text-[#0B172E]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
          {/* Functional segmented filter control */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#0B172E]/12 pb-8 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter ventures by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-sm bg-[#EFECE5] p-1"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`cursor-pointer whitespace-nowrap shrink-0 rounded-sm px-4 py-2 text-xs font-semibold tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#937028] ${
                      isActive
                        ? 'bg-[#071226] text-[#F5F2EB]'
                        : 'text-[#424D63] hover:text-[#071226]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
            <p className="tabular-nums text-xs font-medium text-[#647087]">
              Showing {visibleVentures.length}{' '}
              {visibleVentures.length === 1 ? 'initiative' : 'initiatives'}
            </p>
          </div>

          {/* Grid */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleVentures.map((venture) => (
              <article
                key={venture.id}
                className="flex flex-col overflow-hidden rounded-sm border border-[#0B172E]/12 bg-white"
              >
                {venture.image ? (
                  <div className="aspect-[4/3] overflow-hidden bg-[#081329]">
                    <MediaFrame
                      src={venture.image}
                      alt={venture.imageAlt || venture.title}
                      fallbackTitle={venture.title}
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] flex-col justify-between bg-gradient-to-br from-[#081329] to-[#112445] p-6 text-[#F5F2EB]">
                    <span className="text-xs font-medium tracking-[0.14em] text-[#D4B062]">
                      {venture.category}
                    </span>
                    <div>
                      <div className="mb-3 h-px w-10 bg-[#D4B062]/60" aria-hidden="true" />
                      <p className="font-display text-2xl font-medium leading-snug text-[#FAF9F6]">
                        {venture.role}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#647087]">
                    <span>{venture.category}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="tabular-nums">{venture.period}</span>
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#071226]">
                    {venture.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#424D63]">
                    {venture.summary}
                  </p>
                  <div className="mt-6 border-t border-[#0B172E]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedVenture(venture)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#071226] transition-colors hover:text-[#937028] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#937028]"
                    >
                      <span>View details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Detail Modal */}
      {selectedVenture && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="venture-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050C1B]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedVenture(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#D4B062]/25 bg-[#FAF9F6] text-[#0B172E] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {selectedVenture.image && (
              <div className="h-56 overflow-hidden bg-[#081329] sm:h-64">
                <MediaFrame
                  src={selectedVenture.image}
                  alt={selectedVenture.imageAlt || selectedVenture.title}
                  fallbackTitle={selectedVenture.title}
                />
              </div>
            )}

            <div className="p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#647087]">
                    <span>{selectedVenture.category}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedVenture.period}</span>
                  </p>
                  <h2
                    id="venture-modal-title"
                    className="mt-2 font-display text-3xl font-semibold text-[#071226]"
                  >
                    {selectedVenture.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#937028]">
                    {selectedVenture.role}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedVenture(null)}
                  aria-label="Close detail dialog"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#0B172E]/15 text-[#0B172E] transition-colors hover:border-[#0B172E]/40 hover:bg-[#EFECE5]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#354156]">
                {selectedVenture.summary}
              </p>

              <div className="mt-6 border-t border-[#0B172E]/10 pt-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#647087]">
                  Key Focus Areas
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#354156]">
                  {selectedVenture.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-3 shrink-0 bg-[#937028]"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
