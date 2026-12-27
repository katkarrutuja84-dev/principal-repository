import { ArrowRight } from 'lucide-react';
import {
  ASSETS,
  HERO_HIGHLIGHTS,
  KEY_PILLARS,
  PageId,
  VENTURES,
} from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredVentures = VENTURES.slice(0, 3);

  return (
    <div>
      {/* Split-Screen Editorial Hero — Deep Navy Monograph */}
      <section className="bg-[#050C1B] text-[#F5F2EB]">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Typographic anchor */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="my-auto py-4">
                <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
                  Leadership · Innovation · Entrepreneurship
                </p>

                <h1 className="mt-5 text-balance font-display text-[clamp(2.85rem,5.4vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#FAF9F6]">
                  Indrajit Ghorpade
                </h1>

                <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#C8CDD8] sm:text-[17px]">
                  Advancing principled leadership, thoughtful technology strategy,
                  and entrepreneurial ecosystems—built to translate ambitious
                  ideas into resilient institutions and lasting public value.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('ventures')}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-sm bg-[#D4B062] px-6 py-3 text-sm font-semibold text-[#050C1B] transition-colors hover:bg-[#E5CB85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050C1B]"
                  >
                    <span>Explore Ventures</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex cursor-pointer items-center whitespace-nowrap shrink-0 border-b border-[#D4B062]/50 px-1 py-2.5 text-sm font-medium text-[#E5CB85] transition-colors hover:border-[#F2E0AD] hover:text-[#F2E0AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062]"
                  >
                    Read Biography
                  </button>
                </div>
              </div>
            </div>

            {/* Right column: Studio portrait matching split height */}
            <div className="lg:col-span-5">
              <div className="relative h-[440px] w-full overflow-hidden rounded-sm border border-[#D4B062]/25 bg-[#081329] lg:h-[520px]">
                <MediaFrame
                  src={ASSETS.portrait}
                  alt="Official studio portrait of Indrajit Ghorpade"
                  fallbackTitle="Indrajit Ghorpade"
                  objectPosition="object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050C1B]/80 via-[#050C1B]/25 to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column executive strip below hero split */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#D4B062]/20 pt-9 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <p className="text-xs font-medium tracking-[0.1em] text-[#9EA9BE]">
                  {item.label}
                </p>
                <p className="mt-1.5 font-display text-xl font-medium tracking-wide text-[#F2EFE9]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Pillars — Crisp Warm Ivory Editorial Band */}
      <section className="bg-[#FAF9F6] text-[#0B172E]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#937028]">
              Areas of Focus
            </p>
            <h2 className="mt-3 text-balance font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.15] text-[#071226]">
              Where strategy, craftsmanship, and enterprise intersect.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#0B172E]/12 pt-10 md:grid-cols-3 md:gap-12">
            {KEY_PILLARS.map((pillar) => (
              <article key={pillar.index} className="flex flex-col">
                <span className="tabular-nums font-display text-2xl font-medium text-[#937028]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#071226]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#3B465C]">
                  {pillar.summary}
                </p>
                <p className="mt-5 text-xs font-medium tracking-[0.08em] text-[#647087]">
                  {pillar.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Initiatives — Subtle Pearl Surface */}
      <section className="border-t border-[#0B172E]/8 bg-[#F2EFE9] text-[#0B172E]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#937028]">
                Selected Initiatives
              </p>
              <h2 className="mt-3 text-balance font-display text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.15] text-[#071226]">
                Building platforms and partnerships that endure.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ventures')}
              className="inline-flex cursor-pointer items-center gap-1.5 self-start whitespace-nowrap shrink-0 border-b border-[#0B172E]/30 pb-1 text-sm font-medium text-[#0B172E] transition-colors hover:border-[#937028] hover:text-[#937028] sm:self-auto"
            >
              <span>View all ventures</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredVentures.map((venture) => (
              <article
                key={venture.id}
                onClick={() => onNavigate('ventures')}
                className="group cursor-pointer overflow-hidden rounded-sm border border-[#0B172E]/10 bg-[#FAF9F6] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#081329]">
                  {venture.image ? (
                    <MediaFrame
                      src={venture.image}
                      alt={venture.imageAlt || venture.title}
                      fallbackTitle={venture.title}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : null}
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[#647087]">
                    <span>{venture.category}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="tabular-nums">{venture.period}</span>
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#071226] transition-colors group-hover:text-[#937028]">
                    {venture.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#424D63]">
                    {venture.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Quote & Direct Invitation Band — Deep Navy */}
      <section className="bg-[#081329] text-[#F5F2EB]">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-8 lg:py-24">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
            Guiding Conviction
          </p>
          <blockquote className="mt-6 text-balance font-display text-[clamp(1.75rem,3vw,2.5rem)] font-normal italic leading-[1.35] text-[#FAF9F6]">
            “Meaningful innovation is rarely accidental; it emerges when steady
            discipline meets curiosity, collaboration, and a clear sense of
            purpose.”
          </blockquote>
          <p className="mt-5 text-sm tracking-[0.08em] text-[#C8CDD8]">
            Indrajit Ghorpade
          </p>
          <div className="mt-10">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-sm border border-[#D4B062]/70 bg-transparent px-7 py-3 text-sm font-medium text-[#E5CB85] transition-colors hover:bg-[#D4B062] hover:text-[#050C1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062]"
            >
              <span>Initiate a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
