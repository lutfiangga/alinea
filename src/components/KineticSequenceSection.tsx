import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KINETIC_PHASES } from '../utils/studioLogic';
import { createArchitecturalReveals } from '../utils/scrollAnimations';
import { TranslationContent } from '../utils/i18n';

gsap.registerPlugin(ScrollTrigger);

interface KineticSequenceSectionProps {
  copy: TranslationContent['kinetic'];
}

export function KineticSequenceSection({ copy }: KineticSequenceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const revealCtx = createArchitecturalReveals(sectionRef.current, [
      { targets: '.kinetic-reveal', y: 20, stagger: 0.08, start: 'top 84%' },
      { targets: '.kinetic-card', y: 24, stagger: 0.08, start: 'top 80%' },
    ]);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return () => revealCtx?.revert();
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=1600',
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const next = Math.min(
            KINETIC_PHASES.length - 1,
            Math.floor(self.progress * KINETIC_PHASES.length)
          );
          setActiveIndex((prev) => (prev !== next ? next : prev));
        },
      });
      triggerRef.current = st;
      return () => {
        triggerRef.current = null;
        st.kill();
      };
    });

    return () => {
      revealCtx?.revert();
      mm.revert();
    };
  }, []);

  const handleSelectPhase = (index: number) => {
    setActiveIndex(index);
    const st = triggerRef.current;
    if (st) {
      const targetProgress = (index + 0.15) / KINETIC_PHASES.length;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  const activePhase = KINETIC_PHASES[activeIndex];
  const activeLocalized = copy.phases[activePhase.id];
  const carriageOffset = activePhase.carriageOffsetPct * 2.25;
  const springEnd = 104 + carriageOffset;
  const spineArcY = 18 - activeIndex * 4.5;

  return (
    <section
      id="method"
      ref={sectionRef}
      aria-label={copy.heading}
      className="bg-[#28211E] text-[#F6F1EB] py-20 lg:pt-24 lg:pb-12 lg:min-h-screen flex items-center border-y border-[#3B312D]"
    >
      <div className="max-w-[1280px] mx-auto w-full px-6 md:px-10 py-6 lg:py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div>
            <p className="kinetic-reveal text-xs font-medium tracking-wide text-[#E8C5B8] mb-3">
              {copy.eyebrow}
            </p>
            <h2
              className="kinetic-reveal font-display font-semibold tracking-tight text-[#FBF8F4] leading-tight"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {copy.heading}
            </h2>
          </div>

          <p className="kinetic-reveal text-sm text-[#CFC4BC] max-w-[42ch] leading-relaxed">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#F6F1EB]/10 border-y border-[#F6F1EB]/10">
            {KINETIC_PHASES.map((phase, idx) => {
              const isActive = idx === activeIndex;
              const localized = copy.phases[phase.id];
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => handleSelectPhase(idx)}
                  aria-pressed={isActive}
                  className={`kinetic-card text-left py-5 px-4 transition-colors duration-150 cursor-pointer flex items-start gap-4 rounded-xl my-0.5 ${
                    isActive ? 'bg-[#352C28]' : 'hover:bg-[#312824]'
                  }`}
                >
                  <span
                    className={`font-mono tabular-nums text-xs pt-1 shrink-0 ${
                      isActive ? 'text-[#E8C5B8]' : 'text-[#9F9188]'
                    }`}
                  >
                    {phase.index}.
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-display text-lg font-medium ${
                          isActive ? 'text-[#FBF8F4]' : 'text-[#DED3CA]'
                        }`}
                      >
                        {localized.title}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#C9D8C7] shrink-0">
                        {phase.springLoadKg} kg
                      </span>
                    </div>

                    <p className="text-xs text-[#BFB2A9] mt-1">{localized.subtitle}</p>

                    {isActive && (
                      <p className="text-sm text-[#EFE6DF] leading-relaxed mt-3">
                        {localized.description}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="kinetic-card lg:col-span-7 flex flex-col gap-5">
            <div className="rounded-3xl border border-[#F6F1EB]/15 bg-[#312824] p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F6F1EB]/10">
                <div>
                  <span className="text-xs text-[#CFC4BC]">{copy.schematicLabel}</span>
                  <h3 className="font-display text-xl font-medium text-[#FBF8F4] mt-0.5">
                    {activePhase.index}. {activeLocalized.title}
                  </h3>
                </div>
                <span className="font-mono tabular-nums text-sm text-[#E8C5B8] whitespace-nowrap shrink-0">
                  {copy.travelLabel} {activePhase.carriageOffsetPct}%
                </span>
              </div>

              <div className="py-6">
                <svg
                  viewBox="0 0 560 216"
                  role="img"
                  aria-label={`${copy.schematicLabel}: ${activeLocalized.title}`}
                  className="w-full h-auto"
                >
                  {/* Warm Champagne Rail Chassis */}
                  <rect
                    x="28"
                    y="150"
                    width="504"
                    height="12"
                    rx="6"
                    fill="#3F342F"
                    stroke="#6B5C54"
                    strokeWidth="1"
                  />
                  {/* Soft Sage Active Travel Bar */}
                  <rect
                    x="60"
                    y="154"
                    width={Math.max(12, activePhase.carriageOffsetPct * 4.4)}
                    height="4"
                    rx="2"
                    fill="#C9D8C7"
                  />

                  {/* Footbar & Shoulder Stop Reference */}
                  <line
                    x1="46"
                    y1="94"
                    x2="60"
                    y2="150"
                    stroke="#EADBC8"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="46" cy="94" r="5" fill="#E8C5B8" />

                  {/* Calibrated Warm Ivory & Blush Springs */}
                  {[132, 139, 146].map((yPos, springIdx) => {
                    const startX = 62;
                    const endX = springEnd;
                    const coils = 10;
                    const step = (endX - startX) / coils;
                    const pathPoints = Array.from({ length: coils + 1 }, (_, i) => {
                      const x = startX + i * step;
                      const y =
                        i === 0 || i === coils
                          ? yPos
                          : yPos + (i % 2 === 0 ? -2.5 : 2.5);
                      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                    }).join(' ');

                    return (
                      <path
                        key={springIdx}
                        d={pathPoints}
                        fill="none"
                        stroke={springIdx === 1 ? '#E8C5B8' : '#A9998E'}
                        strokeWidth="1.5"
                      />
                    );
                  })}

                  {/* Moving Cashmere Carriage */}
                  <g
                    style={{
                      transform: `translateX(${carriageOffset}px)`,
                      transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <rect
                      x="104"
                      y="124"
                      width="156"
                      height="24"
                      rx="8"
                      fill="#4B3E38"
                      stroke="#EADBC8"
                      strokeWidth="1.2"
                    />
                    <rect x="228" y="106" width="14" height="18" rx="4" fill="#8C7B70" />
                    <rect x="246" y="114" width="18" height="10" rx="4" fill="#6E5E54" />

                    <path
                      d={`M 128 104 Q 182 ${74 + spineArcY} 236 102`}
                      fill="none"
                      stroke="#E8C5B8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {[0, 0.25, 0.5, 0.75, 1].map((t, dotIdx) => {
                      const cx = 128 + t * 108;
                      const cy =
                        (1 - t) * (1 - t) * 104 +
                        2 * (1 - t) * t * (74 + spineArcY) +
                        t * t * 102;
                      return (
                        <circle
                          key={dotIdx}
                          cx={cx}
                          cy={cy}
                          r="3.4"
                          fill="#FBF8F4"
                          stroke="#B67B6E"
                          strokeWidth="1.4"
                        />
                      );
                    })}
                  </g>

                  {Array.from({ length: 11 }, (_, i) => {
                    const x = 60 + i * 44;
                    return (
                      <g key={i}>
                        <line
                          x1={x}
                          y1="170"
                          x2={x}
                          y2="177"
                          stroke="#7D6F67"
                          strokeWidth="1"
                        />
                        <text
                          x={x}
                          y="192"
                          textAnchor="middle"
                          fill="#B8ACA4"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {i * 10}%
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#F6F1EB]/10">
                <div>
                  <span className="block text-xs text-[#CFC4BC]">{copy.springLoadLabel}</span>
                  <span className="font-mono tabular-nums text-sm md:text-base font-medium text-[#FBF8F4] mt-1 block whitespace-nowrap">
                    {activePhase.springLoadKg} {copy.calibratedUnit}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#CFC4BC]">{copy.tempoLabel}</span>
                  <span className="font-mono tabular-nums text-sm md:text-base font-medium text-[#FBF8F4] mt-1 block whitespace-nowrap">
                    {activeLocalized.tempo}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#CFC4BC]">{copy.focusLabel}</span>
                  <span className="text-sm font-medium text-[#FBF8F4] mt-1 block">
                    {activeLocalized.primaryFocus}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#CFC4BC] px-1">
              <span>{activeLocalized.biomechanicalNote}</span>
              <span className="font-mono tabular-nums">
                {copy.phasePrefix} {activePhase.index} / 0{KINETIC_PHASES.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
