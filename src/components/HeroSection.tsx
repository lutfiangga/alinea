import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { TranslationContent } from '../utils/i18n';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  copy: TranslationContent['hero'];
  onBookTrial: () => void;
}

const SPEC_SURFACES = [
  'bg-[#FBF8F4]',
  'bg-[#F2E4DC]',
  'bg-[#E5ECE4]',
  'bg-[#F3EBDD]',
];

export function HeroSection({ copy, onBookTrial }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const imageInnerRef = useRef<HTMLImageElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      if (imageInnerRef.current) {
        gsap.fromTo(
          imageInnerRef.current,
          { scale: 1.07, yPercent: -3 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-spec-item', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToMethod = () => {
    const target = document.querySelector('#method');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" ref={heroRef} className="pt-28 pb-16 md:pt-32 md:pb-20 bg-[#F6F1EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-3">
            <div>
              <p className="hero-reveal text-xs font-medium tracking-wide text-[#695D56] mb-5">
                {copy.eyebrow}
              </p>

              <h1
                className="hero-reveal font-display font-semibold tracking-tight text-[#28211E] leading-[1.07] mb-6"
                style={{
                  fontSize: 'clamp(2.35rem, 4vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {copy.headline}
              </h1>

              <p className="hero-reveal text-base md:text-[17px] leading-[1.7] text-[#5C5049] max-w-[46ch] mb-8">
                {copy.body}
              </p>
            </div>

            <div className="hero-reveal flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onBookTrial}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#7D4E45] hover:bg-[#6A4038] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToMethod}
                className="inline-flex items-center gap-1.5 py-2.5 px-2 text-sm font-medium text-[#28211E] hover:text-[#7D4E45] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full h-[350px] sm:h-[430px] lg:h-full min-h-[430px] rounded-t-[140px] rounded-b-[28px] overflow-hidden border border-[#E2D6CA] bg-[#EDE3D8]">
              {!imgError ? (
                <img
                  ref={imageInnerRef}
                  src="/src/assets/images/warm_pilates_hero_1796367900586.jpg"
                  alt={copy.imgAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover will-change-transform"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F2E4DC] to-[#E5ECE4]">
                  <span className="font-display text-lg font-medium text-[#28211E]">
                    {copy.fallbackTitle}
                  </span>
                  <span className="text-sm text-[#695D56] mt-1">
                    {copy.fallbackSub}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {copy.specs.map((spec, idx) => (
            <div
              key={spec.label}
              className={`hero-spec-item ${SPEC_SURFACES[idx % SPEC_SURFACES.length]} border border-[#E2D6CA] rounded-2xl p-5 md:p-6 flex flex-col gap-1.5`}
            >
              <span className="font-mono tabular-nums text-xl md:text-2xl font-medium text-[#28211E]">
                {spec.value}
              </span>
              <span className="text-xs md:text-sm text-[#5C5049]">{spec.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
