import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

export function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <div>
      {/* Page Banner */}
      <section className="border-b border-[#D4B062]/15 bg-[#050C1B] text-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062]">
            Gallery &amp; Perspectives
          </p>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-semibold leading-[1.08]">
            Spaces, portraits, and moments from the ecosystem.
          </h1>
        </div>
      </section>

      {/* Media-First Bento Gallery */}
      <section className="bg-[#FAF9F6] text-[#0B172E]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {GALLERY_ITEMS.map((item, index) => {
              const spanClass =
                index === 0
                  ? 'md:col-span-5'
                  : index === 1
                    ? 'md:col-span-7'
                    : 'md:col-span-6';
              const heightClass =
                index <= 1 ? 'h-[380px] sm:h-[440px]' : 'h-[320px] sm:h-[360px]';

              return (
                <figure key={item.id} className={spanClass}>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className={`group relative block w-full cursor-pointer overflow-hidden rounded-sm border border-[#0B172E]/10 bg-[#081329] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#937028] focus-visible:ring-offset-2 ${heightClass}`}
                  >
                    <MediaFrame
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      objectPosition={index === 0 ? 'object-top' : 'object-center'}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050C1B]/75 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                    <span className="absolute bottom-4 left-5 text-xs font-medium tracking-[0.1em] text-[#F5F2EB] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      Open full view
                    </span>
                  </button>
                  <figcaption className="mt-4">
                    <p className="text-xs font-medium text-[#647087]">
                      <span>{item.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.year}</span>
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#071226]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#424D63]">{item.caption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040914]/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#D4B062]/30 text-[#FAF9F6] transition-colors hover:border-[#D4B062] hover:text-[#E5CB85]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative flex w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex w-full items-center justify-center gap-4">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#D4B062]/30 text-[#FAF9F6] transition-colors hover:border-[#D4B062] hover:text-[#E5CB85] sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="max-h-[72vh] w-full overflow-hidden rounded-sm border border-[#D4B062]/20 bg-[#050C1B]">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#D4B062]/30 text-[#FAF9F6] transition-colors hover:border-[#D4B062] hover:text-[#E5CB85] sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 text-center">
              <p className="text-xs text-[#A8B2C5]">
                <span>{selectedItem.category}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedItem.year}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#FAF9F6]">
                {selectedItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#C8CDD8]">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
