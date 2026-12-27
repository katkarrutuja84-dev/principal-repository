import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ASSETS,
  JOURNEY_TIMELINE,
  OFFICIAL_INCUBATION_URL,
  PageId,
} from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const PRINCIPLES = [
  {
    index: '01',
    title: 'Clarity Before Complexity',
    text: 'Distilling multifaceted challenges into focused priorities so teams move with alignment and conviction.',
  },
  {
    index: '02',
    title: 'Craftsmanship & Reliability',
    text: 'Holding digital products, institutional processes, and executive communications to enduring standards.',
  },
  {
    index: '03',
    title: 'Ecosystem Stewardship',
    text: 'Investing time and counsel in emerging founders, academic partners, and collaborative innovation centres.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Banner */}
      <section className="border-b border-[#D4B062]/15 bg-[#050C1B] text-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
            About
          </p>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-semibold leading-[1.08]">
            Leadership grounded in innovation, discipline, and purpose.
          </h1>
        </div>
      </section>

      {/* Biography Split */}
      <section className="bg-[#FAF9F6] text-[#0B172E]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-[420px] overflow-hidden rounded-sm border border-[#0B172E]/10 bg-[#081329] lg:h-full lg:min-h-[480px]">
                <MediaFrame
                  src={ASSETS.portrait}
                  alt="Indrajit Ghorpade executive portrait"
                  fallbackTitle="Indrajit Ghorpade"
                  objectPosition="object-top"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#937028]">
                Executive Profile
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#071226] sm:text-4xl">
                Indrajit Ghorpade
              </h2>
              <div className="mt-6 space-y-5 text-[15.5px] leading-[1.78] text-[#354156]">
                <p>
                  Indrajit Ghorpade operates at the intersection of leadership,
                  modern technology, and entrepreneurial growth—helping
                  institutions, teams, and founders transform thoughtful vision
                  into tangible outcomes.
                </p>
                <p>
                  With a deep appreciation for structured problem solving and
                  digital excellence, his work spans strategic advisory,
                  innovation ecosystem collaboration, and mentoring emerging
                  builders who seek to create durable value.
                </p>
                <p>
                  Working in collaboration with institutional partners such as{' '}
                  <a
                    href={OFFICIAL_INCUBATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 border-b border-[#937028]/60 font-medium text-[#7A5B1A] transition-colors hover:border-[#071226] hover:text-[#071226]"
                  >
                    <span>DYPCOEI Incubation Centre</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  , he champions a culture where innovation, technology, and
                  entrepreneurship reinforce one another.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap gap-6 border-t border-[#0B172E]/12 pt-7 text-sm">
                <div>
                  <p className="text-xs text-[#647087]">Focus</p>
                  <p className="mt-1 font-medium text-[#071226]">
                    Strategy &amp; Innovation
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#647087]">Location</p>
                  <p className="mt-1 font-medium text-[#071226]">
                    Pune, Maharashtra
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#647087]">Affiliation</p>
                  <p className="mt-1 font-medium text-[#071226]">
                    Entrepreneurship Ecosystem
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="border-t border-[#0B172E]/8 bg-[#F2EFE9] text-[#0B172E]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#937028]">
              Philosophy
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-semibold text-[#071226] sm:text-4xl">
              Three principles shaping every decision.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#0B172E]/12 pt-10 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div key={item.index}>
                <span className="tabular-nums font-display text-2xl text-[#937028]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#071226]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3B465C]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Journey Timeline */}
      <section className="bg-[#081329] text-[#F5F2EB]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
                Journey
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#FAF9F6] sm:text-4xl">
                Milestones in leadership &amp; collaboration.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('recognition')}
              className="inline-flex cursor-pointer items-center gap-1.5 self-start whitespace-nowrap shrink-0 border-b border-[#D4B062]/50 pb-1 text-sm font-medium text-[#E5CB85] transition-colors hover:border-[#F2E0AD] hover:text-[#F2E0AD] sm:self-auto"
            >
              <span>View recognition</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 divide-y divide-[#D4B062]/15 border-t border-b border-[#D4B062]/15">
            {JOURNEY_TIMELINE.map((entry) => (
              <div
                key={entry.period}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-3">
                  <p className="tabular-nums text-sm font-medium tracking-[0.06em] text-[#D4B062]">
                    {entry.period}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl font-semibold text-[#FAF9F6]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-[0.06em] text-[#A8B2C5]">
                    {entry.organization}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C8CDD8]">
                    {entry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
