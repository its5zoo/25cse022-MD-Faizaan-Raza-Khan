import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicMotion(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle entrance lift for Hero elements without hiding text at opacity 0
      gsap.from('.hero-stagger', {
        y: 14,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      // Scroll-triggered editorial section reveals (subtle lift, always stays legible)
      const blocks = gsap.utils.toArray<HTMLElement>('.reveal-block');
      blocks.forEach((block) => {
        gsap.from(block, {
          y: 22,
          opacity: 0.25,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 92%',
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);
}
