import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createArchitecturalReveals } from '../utils/scrollAnimations';
import { TranslationContent } from '../utils/i18n';

gsap.registerPlugin(ScrollTrigger);

interface StudioAtmosphereStripProps {
  copy: TranslationContent['atmosphere'];
}

const FRAME_VISUALS = [
  {
    image: '/src/assets/images/warm_pilates_hero_1796367900586.jpg',
    surface: 'bg-[#FBF8F4]',
  },
  {
    image: '/src/assets/images/warm_reformer_curves_1796367900167.jpg',
    surface: 'bg-[#F2E4DC]',
  },
  {
    image: '/src/assets/images/warm_cadillac_grace_1796367900043.jpg',
    surface: 'bg-[#E5ECE4]',
  },
  {
    image: '/src/assets/images/warm_pastel_sanctuary_1796367900965.jpg',
    surface: 'bg-[#F3EBDD]',
  },
];

export function StudioAtmosphereStrip({ copy }: StudioAtmosphereStripProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const revealCtx = createArchitecturalReveals(sectionRef.current, [
      { targets: '.atmosphere-reveal', y: 20, stagger: 0.08, start: 'top 84%' },
      { targets: '.atmosphere-card', y: 24, stagger: 0.08, start: 'top 80%' },
    ]);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return () => revealCtx?.revert();
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current!;
      const getScrollAmount = () => -Math.max(0, track.scrollWidth - window.innerWidth + 48);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(900, track.scrollWidth - window.innerWidth + 48)}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      revealCtx?.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={copy.heading}
      className="bg-[#EFE6DF] border-y border-[#E2D6CA] py-16 lg:pt-24 lg:pb-12 lg:min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-10 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="atmosphere-reveal text-xs font-medium tracking-wide text-[#695D56] mb-2">
              {copy.eyebrow}
            </p>
            <h2
              className="atmosphere-reveal font-display font-semibold tracking-tight text-[#28211E]"
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)',
                textWrap: 'balance',
              }}
            >
              {copy.heading}
            </h2>
          </div>
          <p className="atmosphere-reveal text-sm text-[#5C5049] max-w-[38ch]">
            {copy.description}
          </p>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-6 px-6 md:px-10 lg:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] lg:w-max"
      >
        {copy.frames.map((frame, idx) => {
          const visual = FRAME_VISUALS[idx % FRAME_VISUALS.length];
          return (
            <article
              key={frame.index}
              className={`atmosphere-card w-full lg:w-[480px] shrink-0 ${visual.surface} border border-[#E2D6CA] rounded-3xl overflow-hidden flex flex-col`}
            >
              <div className="h-[230px] sm:h-[260px] bg-[#EDE3D8] overflow-hidden">
                <img
                  src={visual.image}
                  alt={frame.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs text-[#695D56]">
                  <span>{frame.kicker}</span>
                  <span className="font-mono tabular-nums text-[#28211E]">{frame.metric}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#28211E]">
                  {frame.title}
                </h3>
                <p className="text-sm text-[#5C5049] leading-relaxed">{frame.detail}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
