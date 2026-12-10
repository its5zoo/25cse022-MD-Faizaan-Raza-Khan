import { useEffect, useState } from 'react';
import { Eye, Users, X } from 'lucide-react';
import { PirateButton } from '../ui/PirateButton';

interface ClubPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

const CLUB_GALLERY: ClubPhoto[] = [
  {
    id: 'briefing',
    src: '/assets/images/club/club-briefing.jpg',
    alt: 'Faculty mentor addressing undergraduate students during an Innotech briefing',
    title: 'Mentorship & Orientation',
    caption: 'Faculty and senior mentors introducing technical horizons to incoming students.',
  },
  {
    id: 'interview-1',
    src: '/assets/images/club/club-interview-1.jpg',
    alt: 'Innotech Club panel speaking with a student during Recruitment 2026',
    title: 'Recruitment Dialogue',
    caption: 'One-on-one discussions focused on curiosity, foundations, and collaborative spirit.',
  },
  {
    id: 'interview-3',
    src: '/assets/images/club/club-interview-3.jpg',
    alt: 'Innotech recruitment panelists listening to a student candidate',
    title: 'Peer Review Panel',
    caption: 'Exploring candidate interests across web, AI/ML, design, and coding.',
  },
  {
    id: 'quiz',
    src: '/assets/images/club/club-quiz.jpg',
    alt: 'Interactive machine learning quiz on linear regression during a club session',
    title: 'Interactive ML Quiz',
    caption: 'Live projector-led session dissecting linear regression and real-world ML tasks.',
  },
];

interface CommunitySectionProps {
  onOpenJoinModal: () => void;
}

export function CommunitySection({ onOpenJoinModal }: CommunitySectionProps) {
  const [lightboxPhoto, setLightboxPhoto] = useState<ClubPhoto | null>(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxPhoto]);

  return (
    <section
      id="community"
      className="relative overflow-hidden bg-[#080B0C] py-20 lg:py-28 border-t border-[#C8A46B]/18"
    >
      {/* Atmospheric Fleet Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-25">
        <img
          src="/assets/images/generated/community-fleet.webp"
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B0C] via-[#080B0C]/75 to-[#080B0C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Copy */}
          <div className="reveal-block lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 border border-[#C8A46B]/35 bg-[#0D1519]/90 px-3.5 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.24em] text-[#65B9B3]">
              <Users className="h-3.5 w-3.5 text-[#C8A46B]" aria-hidden="true" />
              COMMUNITY & GALLERY
            </div>

            <h2
              className="font-display font-bold uppercase leading-[1.06] tracking-[0.04em] text-[#EAE3D6]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.45rem)' }}
            >
              NO CREW <br />
              <span className="text-[#E1C38D]">SAILS ALONE.</span>
            </h2>

            <div
              className="h-px w-24 bg-gradient-to-r from-[#C8A46B] to-transparent"
              aria-hidden="true"
            />

            <p className="text-base leading-relaxed text-[#EAE3D6]/90">
              Great software and bold design are rarely forged in isolation. Inside Innotech Club,
              students across semesters learn side by side—sharing technical workshops, live
              quizzes, recruitment interviews, and collaborative project critiques.
            </p>

            <p className="text-sm leading-relaxed text-[#A6AFAD] sm:text-base">
              Every photograph in this gallery comes straight from the official Innotech Recruitment
              2026 archive—capturing real student builders stepping into the community.
            </p>

            <div className="pt-2">
              <PirateButton variant="primary" onClick={onOpenJoinModal}>
                Join the Crew
              </PirateButton>
            </div>
          </div>

          {/* Authentic Club Photo Grid */}
          <div className="reveal-block lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CLUB_GALLERY.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className="group relative overflow-hidden border border-[#C8A46B]/30 bg-[#0D1519] text-left transition-all duration-300 hover:border-[#E1C38D] cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="club-photo-crop h-full w-full transition-transform duration-500 group-hover:scale-[1.28]"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(8,11,12,0.12) 0%, rgba(8,11,12,0.88) 100%)',
                    }}
                  />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-[#C8A46B]/45 bg-[#080B0C]/80 text-[#E1C38D] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.04em] text-[#EAE3D6] group-hover:text-[#E1C38D]">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A6AFAD]">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040607]/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden border border-[#C8A46B]/50 bg-[#0D1519]"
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
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#080B0C]">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="club-photo-crop h-full w-full"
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
