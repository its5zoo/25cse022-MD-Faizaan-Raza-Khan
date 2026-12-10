import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Eye, Users, X } from 'lucide-react';
import {
  ACTIVITY_TRACKS,
  CLUB_GALLERY,
  CREW_FEED_ITEMS,
  type ClubPhoto,
  type CrewFeedItem,
} from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';
import { PirateButton } from '../ui/PirateButton';

const CATEGORIES: CrewFeedItem['category'][] = [
  'All',
  'Recruitment',
  'Technical Sessions',
  'Workshops',
  'Coding Challenges',
];

interface CrewAndCommunitySectionProps {
  onOpenJoinModal: () => void;
}

export function CrewAndCommunitySection({ onOpenJoinModal }: CrewAndCommunitySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CrewFeedItem['category']>('All');
  const [pageIndex, setPageIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [activeItem, setActiveItem] = useState<CrewFeedItem | null>(null);
  const [activeTrackId, setActiveTrackId] = useState<string>(ACTIVITY_TRACKS[0].id);
  const [lightboxPhoto, setLightboxPhoto] = useState<ClubPhoto | null>(null);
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

  useEffect(() => {
    if (!activeItem && !lightboxPhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveItem(null);
        setLightboxPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeItem, lightboxPhoto]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return CREW_FEED_ITEMS;
    return CREW_FEED_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const maxStartIndex = Math.max(0, filteredItems.length - cardsPerView);
  const safeIndex = Math.min(pageIndex, maxStartIndex);

  const goPrev = () => setPageIndex((prev) => Math.max(0, prev - 1));
  const goNext = () => setPageIndex((prev) => Math.min(maxStartIndex, prev + 1));

  const visibleItems = filteredItems.slice(safeIndex, safeIndex + cardsPerView);

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-[#080B0C] py-20 lg:py-28 border-t border-[#C8A46B]/20"
    >
      {/* Subtle Fleet Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.16]">
        <img
          src="/assets/images/generated/community-fleet.webp"
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B0C] via-[#080B0C]/70 to-[#080B0C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 lg:px-8">
        {/* PART A — Latest from the Crew Carousel */}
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
              Authentic moments from Innotech Recruitment 2026 and club technical sessions, paired
              with clearly labeled concept workshop tracks.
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
                    : 'border-[#C8A46B]/22 bg-[#0D1519]/90 text-[#A6AFAD] hover:border-[#C8A46B]/60 hover:text-[#EAE3D6]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Carousel Cards Grid — Pure Unobstructed Photography + Engraved Metadata */}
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
              className="group brass-frame flex flex-col border border-[#C8A46B]/25 bg-[#0D1519] transition-colors duration-300 hover:border-[#C8A46B]/75"
            >
              {/* Pure Uncluttered 16:10 Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B0C]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1519]/85 via-transparent to-transparent" />
              </div>

              {/* Editorial Card Copy */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-condensed text-[11px] font-semibold uppercase tracking-[0.2em]">
                    <span className="text-[#E1C38D]">{item.category}</span>
                    <span className="text-[#C8A46B]/40" aria-hidden="true">
                      •
                    </span>
                    <span className="text-[#65B9B3]">{item.statusBadge}</span>
                  </div>
                  <p className="mt-1.5 font-condensed text-xs tracking-[0.18em] uppercase text-[#A6AFAD]">
                    {item.dateLabel}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold uppercase leading-snug tracking-[0.03em] text-[#EAE3D6] transition-colors group-hover:text-[#E1C38D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6AFAD]">{item.excerpt}</p>
                </div>

                <div className="mt-6 border-t border-[#C8A46B]/15 pt-4">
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
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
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

        {/* PART B — Community Gallery & Shipyard Activity Tracks */}
        <div id="community" className="mt-24 border-t border-[#C8A46B]/20 pt-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Authentic Recruitment 2026 Gallery */}
            <div className="reveal-block lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-[0.26em] text-[#65B9B3]">
                    <Users className="h-3.5 w-3.5 text-[#C8A46B]" aria-hidden="true" />
                    COMMUNITY &amp; OFFICIAL ARCHIVE
                  </p>
                  <h2
                    className="font-display font-bold uppercase leading-[1.06] tracking-[0.04em] text-[#EAE3D6]"
                    style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
                  >
                    NO CREW <span className="text-[#E1C38D]">SAILS ALONE.</span>
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CLUB_GALLERY.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="group brass-frame relative overflow-hidden border border-[#C8A46B]/28 bg-[#0D1519] text-left transition-colors duration-300 hover:border-[#E1C38D] cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, transparent 45%, rgba(8,11,12,0.88) 100%)',
                        }}
                      />
                      <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-[#C8A46B]/50 bg-[#080B0C]/85 text-[#E1C38D] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="p-4">
                      <h3 className="font-display text-base font-bold uppercase tracking-[0.04em] text-[#EAE3D6] group-hover:text-[#E1C38D]">
                        {photo.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A6AFAD]">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Engraved 4-Track Shipyard Activities Ledger (Distinct Editorial Layout) */}
            <div className="reveal-block lg:col-span-5 space-y-6">
              <div>
                <p className="font-condensed text-xs font-semibold uppercase tracking-[0.26em] text-[#C8A46B]">
                  SHIPYARD ACTIVITIES
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#A6AFAD] sm:text-base">
                  Four recurring formats where undergraduate members move from curiosity to real
                  engineering and design craft.
                </p>
              </div>

              <div className="divide-y divide-[#C8A46B]/20 border-t border-b border-[#C8A46B]/25">
                {ACTIVITY_TRACKS.map((track) => {
                  const isActive = activeTrackId === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setActiveTrackId(track.id)}
                      onMouseEnter={() => setActiveTrackId(track.id)}
                      className={`group flex w-full flex-col py-5 text-left transition-colors cursor-pointer ${
                        isActive ? 'bg-[#102A30]/35 px-4' : 'px-2 hover:bg-[#0D1519]/70'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span
                            className={`font-condensed text-sm font-bold tracking-[0.2em] ${
                              isActive ? 'text-[#E1C38D]' : 'text-[#C8A46B]/65'
                            }`}
                          >
                            {track.index}
                          </span>
                          <div>
                            <p className="font-condensed text-[10px] font-semibold uppercase tracking-[0.22em] text-[#65B9B3]">
                              {track.subtitle}
                            </p>
                            <h3 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[#EAE3D6]">
                              {track.title}
                            </h3>
                          </div>
                        </div>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? 'translate-x-1 text-[#E1C38D]'
                              : 'text-[#C8A46B]/50 group-hover:translate-x-1'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      {isActive && (
                        <p className="mt-3 pl-8 text-sm leading-relaxed text-[#EAE3D6]/85">
                          {track.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <PirateButton variant="primary" onClick={onOpenJoinModal}>
                  Join the Crew
                </PirateButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dispatch Detail Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dispatch-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040607]/90 p-4 backdrop-blur-md"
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
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1519] via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close dispatch"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-[#C8A46B]/45 bg-[#080B0C]/85 text-[#EAE3D6] hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 font-condensed text-xs font-semibold uppercase tracking-[0.2em]">
                <span className="text-[#E1C38D]">{activeItem.category}</span>
                <span className="text-[#C8A46B]/40" aria-hidden="true">
                  •
                </span>
                <span className="text-[#65B9B3]">
                  {activeItem.statusBadge} — {activeItem.dateLabel}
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

      {/* Photo Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040607]/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="panel-bevel relative w-full max-w-3xl overflow-hidden border border-[#C8A46B]/50 bg-[#0D1519]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center border border-[#C8A46B]/50 bg-[#080B0C]/85 text-[#EAE3D6] hover:text-[#E1C38D] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#080B0C]">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="border-t border-[#C8A46B]/20 p-5 sm:p-6">
              <p className="font-condensed text-[11px] font-semibold uppercase tracking-[0.24em] text-[#65B9B3]">
                OFFICIAL INNOTECH ARCHIVE PHOTOGRAPH
              </p>
              <h3
                id="lightbox-title"
                className="mt-1 font-display text-xl font-bold uppercase text-[#EAE3D6]"
              >
                {lightboxPhoto.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#A6AFAD]">{lightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
