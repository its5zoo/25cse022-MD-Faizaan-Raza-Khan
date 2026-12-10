import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicMotion(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Hero crisp staggered title entrance (always stays 100% readable)
      gsap.from('.hero-stagger', {
        y: 16,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Editorial section blocks: dynamic weighted lift + subtle scale reveal
      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((block) => {
        gsap.from(block, {
          y: 34,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: block,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Staggered card grid cascades
      gsap.utils.toArray<HTMLElement>('.stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.stagger-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 38,
          scale: 0.97,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: grid,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Continuous scrubbed scroll-parallax on editorial images
      gsap.utils.toArray<HTMLElement>('.parallax-media').forEach((media) => {
        gsap.fromTo(
          media,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: media.parentElement ?? media,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          },
        );
      });

      // Decorative horizontal gold rule drawing animation
      gsap.utils.toArray<HTMLElement>('.draw-rule').forEach((rule) => {
        gsap.from(rule, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: rule,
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
