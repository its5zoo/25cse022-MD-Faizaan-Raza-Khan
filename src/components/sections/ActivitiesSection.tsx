import { ACTIVITIES_PANELS } from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';

export function ActivitiesSection() {
  return (
    <section
      id="activities"
      className="relative bg-[#0A1114] py-20 lg:py-28 border-t border-[#C8A46B]/18"
    >
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="reveal-block mx-auto max-w-3xl text-center">
          <CompassDivider label="SHIPYARD & ARENA" className="mb-5" />
          <h2
            className="font-display font-bold uppercase tracking-[0.05em] text-[#EAE3D6]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.4rem)' }}
          >
            WORKSHOPS &amp; ACTIVITIES
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6AFAD] sm:text-lg">
            Four recurring ways members sharpen their craft—combining guided engineering sessions,
            rapid UI sprints, team builds, and logical gauntlets.
          </p>
        </div>

        <div className="reveal-block mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVITIES_PANELS.map((panel) => (
            <article
              key={panel.id}
              className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden border border-[#C8A46B]/25 bg-[#0D1519]"
            >
              <img
                src={panel.image}
                alt={panel.imageAlt}
                className={`absolute inset-0 h-full w-full transition-transform duration-700 ${
                  panel.isClubPhoto
                    ? 'club-photo-crop group-hover:scale-[1.28]'
                    : 'object-cover group-hover:scale-105'
                }`}
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(8,11,12,0.22) 0%, rgba(8,11,12,0.58) 45%, rgba(8,11,12,0.96) 100%)',
                }}
              />

              <div className="relative z-10 p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.24em] text-[#65B9B3]">
                    {panel.subtitle}
                  </span>
                  <span className="font-condensed text-xs font-bold tracking-[0.2em] text-[#C8A46B]">
                    {panel.index}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6] transition-colors group-hover:text-[#E1C38D]">
                  {panel.title}
                </h3>

                <div className="my-3 h-px w-12 bg-[#C8A46B]/60 transition-all duration-300 group-hover:w-24" />

                <p className="text-sm leading-relaxed text-[#A6AFAD]">{panel.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
