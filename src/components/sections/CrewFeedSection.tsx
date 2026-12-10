import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CREW_FEED_ITEMS, type CrewFeedItem } from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';

const CATEGORIES: CrewFeedItem['category'][] = [
  'All',
  'Recruitment',
  'Technical Sessions',
  'Hackathons',
  'Workshops',
  'Coding Challenges',
];

export function CrewFeedSection() {
  const [selectedCategory, setSelectedCategory] = useState<CrewFeedItem['category']>('All');
  const [pageIndex, setPageIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [activeItem, setActiveItem] = useState<CrewFeedItem | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return CREW_FEED_ITEMS;
    return CREW_FEED_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const maxStartIndex = Math.max(0, filteredItems.length - cardsPerView);
  const safeIndex = Math.min(pageIndex, maxStartIndex);

  useEffect(() => {
    if (!activeItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeItem]);

  const goPrev = () => setPageIndex((prev) => Math.max(0, prev - 1));
  const goNext = () => setPageIndex((prev) => Math.min(maxStartIndex, prev + 1));

  const visibleItems = filteredItems.slice(safeIndex, safeIndex + cardsPerView);

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-[#0A1114] py-20 lg:py-28 border-t border-[#C8A46B]/18"
    >
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        {/* Heading + Carousel Controls */}
        <div className="reveal-block flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <CompassDivider label="DISPATCHES & CHRONICLES" className="mb-4 max-w-xs" />
            <h2
              className="font-display font-bold uppercase tracking-[0.05em] text-[#EAE3D6]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)' }}
            >
              LATEST FROM THE CREW
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#A6AFAD] sm:text-base">
              Verified club moments from Innotech Recruitment 2026 alongside clearly marked
              concept workshop and coding challenge tracks.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIndex === 0}
              aria-label="Previous dispatches"
              className="flex h-11 w-11 items-center justify-center border border-[#C8A46B]/40 bg-[#0D1519] text-[#EAE3D6] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={safeIndex >= maxStartIndex}
              aria-label="Next dispatches"
              className="flex h-11 w-11 items-center justify-center border border-[#C8A46B]/40 bg-[#0D1519] text-[#EAE3D6] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter dispatches by category"
          className="reveal-block mt-8 flex flex-wrap gap-2 border-b border-[#C8A46B]/15 pb-5"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setPageIndex(0);
                }}
                className={`px-4 py-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-200 cursor-pointer border ${
                  active
                    ? 'border-[#C8A46B] bg-[#C8A46B] text-[#080B0C]'
                    : 'border-[#C8A46B]/22 bg-[#0D1519] text-[#A6AFAD] hover:border-[#C8A46B]/60 hover:text-[#EAE3D6]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Carousel Cards Grid */}
        <div
          className="reveal-block mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta < -40) goNext();
            if (delta > 40) goPrev();
            touchStartX.current = null;
          }}
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col border border-[#C8A46B]/22 bg-[#0D1519] transition-all duration-300 hover:border-[#C8A46B]/70"
            >
              {/* Landscape Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#080B0C]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className={`h-full w-full transition-transform duration-500 ${
                    item.isClubPhoto
                      ? 'club-photo-crop group-hover:scale-[1.28]'
                      : 'object-cover group-hover:scale-105'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1519] via-transparent to-[#080B0C]/45" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="border border-[#C8A46B]/45 bg-[#080B0C]/85 px-2.5 py-1 font-condensed text-[11px] font-bold uppercase tracking-[0.2em] text-[#E1C38D]">
                    {item.category}
                  </span>
                  <span className="border border-[#65B9B3]/40 bg-[#080B0C]/85 px-2.5 py-1 font-condensed text-[10px] font-semibold uppercase tracking-[0.18em] text-[#65B9B3]">
                    {item.statusBadge}
                  </span>
                </div>
              </div>

              {/* Editorial Card Copy */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-condensed text-xs tracking-[0.2em] uppercase text-[#A6AFAD]">
                    {item.dateLabel}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold uppercase leading-snug tracking-[0.03em] text-[#EAE3D6] transition-colors group-hover:text-[#E1C38D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6AFAD]">{item.excerpt}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#C8A46B]/15">
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="inline-flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#C8A46B] transition-colors hover:text-[#E1C38D] cursor-pointer"
                  >
                    Read Dispatch
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* Hover Gold Edge Accent */}
              <div className="h-[2px] w-0 bg-[#C8A46B] transition-all duration-300 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* Pagination Indicators */}
        {maxStartIndex > 0 && (
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {Array.from({ length: maxStartIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show dispatch page ${idx + 1}`}
                onClick={() => setPageIndex(idx)}
                className={`h-2 transition-all duration-300 cursor-pointer ${
                  idx === safeIndex
                    ? 'w-8 bg-[#C8A46B]'
                    : 'w-2.5 bg-[#C8A46B]/30 hover:bg-[#C8A46B]/65'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Dispatch Detail Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dispatch-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040607]/88 p-4 backdrop-blur-md"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="panel-bevel relative w-full max-w-2xl overflow-hidden border border-[#C8A46B]/45 bg-[#0D1519]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#080B0C]">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className={`h-full w-full ${
                  activeItem.isClubPhoto ? 'club-photo-crop' : 'object-cover'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1519] via-transparent to-[#080B0C]/45" />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close dispatch"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-[#C8A46B]/45 bg-[#080B0C]/85 text-[#EAE3D6] hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-[#C8A46B]/40 bg-[#102A30]/70 px-3 py-1 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#E1C38D]">
                  {activeItem.category}
                </span>
                <span className="font-condensed text-xs tracking-[0.2em] uppercase text-[#65B9B3]">
                  {activeItem.statusBadge} • {activeItem.dateLabel}
                </span>
              </div>
              <h3
                id="dispatch-modal-title"
                className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6]"
              >
                {activeItem.title}
              </h3>
              <p className="text-base leading-relaxed text-[#EAE3D6]/90">
                {activeItem.fullDetail}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
