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
      className="relative overflow-hidden bg-[#080B0C] py-20 lg:py-28 border-t border-[#E2AA28]/20"
    >
      {/* Subtle Fleet Atmospheric Backdrop with Parallax */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.16]">
        <img
          src="/assets/images/generated/community-fleet.webp"
          alt=""
          className="parallax-media h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B0C] via-[#080B0C]/70 to-[#080B0C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 lg:px-8">
        {/* PART A — Latest from the Crew Carousel */}
        <div className="reveal-block flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <CompassDivider label="DISPATCHES & CHRONICLES" className="mb-4 max-w-xs" />
            <h2
              className="font-condensed font-bold uppercase tracking-[0.04em] text-[#FFFFFF]"
              style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.6rem)' }}
            >
              LATEST FROM THE CREW
            </h2>
            <p className="mt-2 max-w-2xl font-body text-sm text-[#B3BCB9] sm:text-base">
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
              className="flex h-11 w-11 items-center justify-center border border-[#E2AA28]/45 bg-[#0D1519] text-[#F2EDE4] transition-colors hover:border-[#FFFFFF] hover:bg-[#F7F4EE] hover:text-[#080B0C] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={safeIndex >= maxStartIndex}
              aria-label="Next dispatches"
              className="flex h-11 w-11 items-center justify-center border border-[#E2AA28]/45 bg-[#0D1519] text-[#F2EDE4] transition-colors hover:border-[#FFFFFF] hover:bg-[#F7F4EE] hover:text-[#080B0C] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter dispatches by category"
          className="reveal-block mt-8 flex flex-wrap gap-2 border-b border-white/15 pb-5"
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
                className={`px-4 py-2 font-condensed text-xs font-bold uppercase tracking-[0.16em] transition-all duration-250 cursor-pointer border ${
                  active
                    ? 'border-[#E2AA28] bg-[#E2AA28] text-[#080B0C]'
                    : 'border-white/20 bg-[#0D1519]/90 text-[#B3BCB9] hover:border-[#FFFFFF] hover:bg-[#F7F4EE] hover:text-[#080B0C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Carousel Cards Grid — Smooth White Inversion Hover */}
        <div
          className="stagger-grid mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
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
              className="stagger-card card-invert group brass-frame flex flex-col border border-[#E2AA28]/25"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B0C]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1519]/75 via-transparent to-transparent transition-opacity duration-300 group-hover:opacity-40" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.16em]">
                    <span className="invert-accent text-[#E2AA28]">{item.category}</span>
                    <span className="invert-muted text-white/30" aria-hidden="true">
                      •
                    </span>
                    <span className="invert-muted text-[#65B9B3]">{item.statusBadge}</span>
                  </div>
                  <p className="invert-muted mt-1.5 font-condensed text-xs tracking-[0.16em] uppercase text-[#B3BCB9]">
                    {item.dateLabel}
                  </p>
                  <h3 className="invert-title mt-2 font-condensed text-2xl font-bold uppercase leading-[1.08] tracking-[0.03em] text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="invert-muted mt-3 font-body text-sm leading-relaxed text-[#B3BCB9]">
                    {item.excerpt}
                  </p>
                </div>

                <div className="invert-divider mt-6 border-t border-white/15 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="invert-accent inline-flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#E2AA28] cursor-pointer"
                  >
                    Read Dispatch
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5"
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
                    ? 'w-9 bg-[#E2AA28]'
                    : 'w-2.5 bg-white/30 hover:bg-[#FFFFFF]'
                }`}
              />
            ))}
          </div>
        )}

        {/* PART B — Community Gallery & Shipyard Activity Tracks */}
        <div id="community" className="mt-24 border-t border-white/15 pt-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left: Authentic Recruitment 2026 Gallery with Smooth White Card Hover */}
            <div className="reveal-block lg:col-span-7 space-y-6">
              <div>
                <p className="mb-2 inline-flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#65B9B3]">
                  <Users className="h-3.5 w-3.5 text-[#E2AA28]" aria-hidden="true" />
                  COMMUNITY &amp; OFFICIAL ARCHIVE
                </p>
                <h2
                  className="font-condensed font-bold uppercase leading-[1.02] tracking-[0.03em] text-[#FFFFFF]"
                  style={{ fontSize: 'clamp(2.15rem, 4vw, 3.45rem)' }}
                >
                  NO CREW <span className="text-[#E2AA28]">SAILS ALONE.</span>
                </h2>
              </div>

              <div className="stagger-grid grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CLUB_GALLERY.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="stagger-card card-invert group brass-frame relative overflow-hidden border border-[#E2AA28]/28 text-left cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div
                        className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-45"
                        style={{
                          background:
                            'linear-gradient(180deg, transparent 45%, rgba(8,11,12,0.85) 100%)',
                        }}
                      />
                      <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-white/40 bg-[#080B0C]/85 text-[#FFFFFF] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="p-4">
                      <h3 className="invert-title font-condensed text-lg font-bold uppercase tracking-[0.04em] text-[#FFFFFF]">
                        {photo.title}
                      </h3>
                      <p className="invert-muted mt-1 font-body text-xs leading-relaxed text-[#B3BCB9]">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Engraved 4-Track Shipyard Activities Ledger (White Inversion Hover) */}
            <div className="reveal-block lg:col-span-5 space-y-6">
              <div>
                <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#E2AA28]">
                  SHIPYARD ACTIVITIES
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#B3BCB9] sm:text-base">
                  Four recurring formats where undergraduate members move from curiosity to real
                  engineering and design craft.
                </p>
              </div>

              <div className="divide-y divide-white/15 border-t border-b border-[#E2AA28]/30">
                {ACTIVITY_TRACKS.map((track) => {
                  const isActive = activeTrackId === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setActiveTrackId(track.id)}
                      onMouseEnter={() => setActiveTrackId(track.id)}
                      data-active={isActive}
                      className="card-invert group flex w-full flex-col px-4 py-5 text-left cursor-pointer"
                    >
                      <div className="flex w-full items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="invert-accent font-condensed text-sm font-bold tracking-[0.2em] text-[#E2AA28]">
                            {track.index}
                          </span>
                          <div>
                            <p className="invert-muted font-condensed text-[11px] font-semibold uppercase tracking-[0.18em] text-[#65B9B3]">
                              {track.subtitle}
                            </p>
                            <h3 className="invert-title font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#FFFFFF]">
                              {track.title}
                            </h3>
                          </div>
                        </div>
                        <ArrowRight
                          className={`invert-accent h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? 'translate-x-1 text-[#080B0C]'
                              : 'text-[#E2AA28]/70 group-hover:translate-x-1'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      {isActive && (
                        <p className="invert-muted mt-3 pl-8 font-body text-sm leading-relaxed text-[#364146]">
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
            className="panel-bevel relative w-full max-w-2xl overflow-hidden border border-[#E2AA28]/50 bg-[#0D1519]"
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
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-[#E2AA28]/50 bg-[#080B0C]/85 text-[#F2EDE4] hover:bg-[#F7F4EE] hover:text-[#080B0C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 font-condensed text-xs font-bold uppercase tracking-[0.18em]">
                <span className="text-[#E2AA28]">{activeItem.category}</span>
                <span className="text-white/30" aria-hidden="true">
                  •
                </span>
                <span className="text-[#65B9B3]">
                  {activeItem.statusBadge} — {activeItem.dateLabel}
                </span>
              </div>
              <h3
                id="dispatch-modal-title"
                className="font-condensed text-3xl font-bold uppercase tracking-[0.03em] text-[#FFFFFF]"
              >
                {activeItem.title}
              </h3>
              <p className="font-body text-base leading-relaxed text-[#F2EDE4]/90">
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
            className="panel-bevel relative w-full max-w-3xl overflow-hidden border border-[#E2AA28]/55 bg-[#0D1519]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center border border-[#E2AA28]/50 bg-[#080B0C]/85 text-[#F2EDE4] hover:bg-[#F7F4EE] hover:text-[#080B0C] cursor-pointer"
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
            <div className="border-t border-white/15 p-5 sm:p-6">
              <p className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#65B9B3]">
                OFFICIAL INNOTECH ARCHIVE PHOTOGRAPH
              </p>
              <h3
                id="lightbox-title"
                className="mt-1 font-condensed text-2xl font-bold uppercase text-[#FFFFFF]"
              >
                {lightboxPhoto.title}
              </h3>
              <p className="mt-1.5 font-body text-sm text-[#B3BCB9]">{lightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
