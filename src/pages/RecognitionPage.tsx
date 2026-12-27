import { ArrowUpRight } from 'lucide-react';
import {
  ASSETS,
  OFFICIAL_INCUBATION_URL,
  RECOGNITION_ITEMS,
} from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

export function RecognitionPage() {
  return (
    <div>
      {/* Page Banner */}
      <section className="border-b border-[#D4B062]/15 bg-[#050C1B] text-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
            Recognition &amp; Highlights
          </p>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-semibold leading-[1.08]">
            Institutional collaborations, forums, and notable milestones.
          </h1>
        </div>
      </section>

      {/* Clean Editorial Ledger */}
      <section className="bg-[#FAF9F6] text-[#0B172E]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="divide-y divide-[#0B172E]/12 border-t border-b border-[#0B172E]/12">
            {RECOGNITION_ITEMS.map((item) => (
              <article
                key={item.title}
                className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-2">
                  <p className="tabular-nums font-display text-3xl font-medium text-[#937028]">
                    {item.year}
                  </p>
                </div>

                <div className="md:col-span-10">
                  <p className="text-xs font-medium text-[#647087]">
                    <span>{item.context}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#071226] sm:text-3xl">
                    {item.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-[15px] leading-[1.7] text-[#3B465C]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight Partnership with DYPCOEI Incubation Centre */}
      <section className="bg-[#081329] text-[#F5F2EB]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
                Institutional Craftsmanship
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#FAF9F6] sm:text-4xl">
                DYPCOEI Incubation Centre
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#C8CDD8]">
                This official portfolio was designed and developed by the
                DYPCOEI Incubation Centre—reflecting a shared commitment to
                innovation, technology, and entrepreneurship across academic and
                professional domains.
              </p>
              <div className="mt-8">
                <a
                  href={OFFICIAL_INCUBATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#D4B062]/70 px-6 py-3 text-sm font-medium text-[#E5CB85] transition-colors hover:bg-[#D4B062] hover:text-[#050C1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B062]"
                >
                  <span>Visit Official Website</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-[340px] overflow-hidden rounded-sm border border-[#D4B062]/20 bg-[#050C1B] lg:h-full lg:min-h-[380px]">
                <MediaFrame
                  src={ASSETS.campus}
                  alt="Modern innovation campus architecture at twilight"
                  fallbackTitle="DYPCOEI Incubation Centre"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
