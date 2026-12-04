import { useEffect, useRef, useState } from 'react';
import { createArchitecturalReveals } from '../utils/scrollAnimations';
import { TranslationContent } from '../utils/i18n';

interface ApparatusBentoSectionProps {
  copy: TranslationContent['apparatus'];
}

export function ApparatusBentoSection({ copy }: ApparatusBentoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = createArchitecturalReveals(sectionRef.current, [
      { targets: '.apparatus-reveal', y: 20, stagger: 0.08, start: 'top 84%' },
      { targets: '.bento-card', y: 26, stagger: 0.09, start: 'top 78%' },
    ]);

    return () => ctx?.revert();
  }, []);

  const markError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section id="apparatus" ref={sectionRef} className="py-20 md:py-28 bg-[#F6F1EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="apparatus-reveal text-xs font-medium tracking-wide text-[#695D56] mb-3">
              {copy.eyebrow}
            </p>
            <h2
              className="apparatus-reveal font-display font-semibold tracking-tight text-[#28211E] leading-tight"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {copy.heading}
            </h2>
          </div>

          <p className="apparatus-reveal text-sm md:text-base text-[#5C5049] max-w-[44ch] leading-relaxed">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <article className="bento-card lg:col-span-2 bg-[#FBF8F4] border border-[#E2D6CA] rounded-3xl overflow-hidden flex flex-col">
            <div className="h-[260px] sm:h-[320px] bg-[#EDE3D8] overflow-hidden">
              {!imgErrors.reformer ? (
                <img
                  src="/src/assets/images/warm_reformer_curves_1796367900167.jpg"
                  alt={copy.cards.reformer.alt}
                  referrerPolicy="no-referrer"
                  onError={() => markError('reformer')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#F2E4DC] text-sm text-[#695D56]">
                  {copy.cards.reformer.title}
                </div>
              )}
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-[#695D56]">
                <span>{copy.cards.reformer.kickerLeft}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{copy.cards.reformer.kickerRight}</span>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-[#28211E]">
                {copy.cards.reformer.title}
              </h3>
              <p className="text-sm md:text-base text-[#5C5049] leading-relaxed max-w-[60ch]">
                {copy.cards.reformer.body}
              </p>
            </div>
          </article>

          <article className="bento-card lg:col-span-1 bg-[#F2E4DC] border border-[#E2D6CA] rounded-3xl overflow-hidden flex flex-col">
            <div className="h-[260px] sm:h-[320px] bg-[#EDE3D8] overflow-hidden">
              {!imgErrors.cadillac ? (
                <img
                  src="/src/assets/images/warm_cadillac_grace_1796367900043.jpg"
                  alt={copy.cards.cadillac.alt}
                  referrerPolicy="no-referrer"
                  onError={() => markError('cadillac')}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#F2E4DC] text-sm text-[#695D56]">
                  {copy.cards.cadillac.title}
                </div>
              )}
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-2 flex-1">
              <div className="flex items-center gap-2 text-xs text-[#695D56]">
                <span>{copy.cards.cadillac.kickerLeft}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{copy.cards.cadillac.kickerRight}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#28211E]">
                {copy.cards.cadillac.title}
              </h3>
              <p className="text-sm text-[#5C5049] leading-relaxed">
                {copy.cards.cadillac.body}
              </p>
            </div>
          </article>

          <article className="bento-card lg:col-span-1 bg-[#E5ECE4] border border-[#D4DFD2] rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#556355] mb-2">
                <span>{copy.cards.chair.kickerLeft}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{copy.cards.chair.kickerRight}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#28211E] mb-2">
                {copy.cards.chair.title}
              </h3>
              <p className="text-sm text-[#4B584B] leading-relaxed">
                {copy.cards.chair.body}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D4DFD2] bg-[#FBF8F4] p-5">
              <svg
                viewBox="0 0 260 120"
                role="img"
                aria-label={copy.cards.chair.title}
                className="w-full h-auto"
              >
                <rect
                  x="24"
                  y="28"
                  width="54"
                  height="68"
                  rx="8"
                  fill="none"
                  stroke="#28211E"
                  strokeWidth="1.6"
                />
                <line
                  x1="78"
                  y1="68"
                  x2="112"
                  y2="88"
                  stroke="#7D4E45"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <line
                  x1="78"
                  y1="76"
                  x2="112"
                  y2="96"
                  stroke="#8A9B87"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M 148 96 Q 192 28 236 96 Z"
                  fill="none"
                  stroke="#28211E"
                  strokeWidth="1.6"
                />
                <line
                  x1="142"
                  y1="96"
                  x2="242"
                  y2="96"
                  stroke="#B8ACA4"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          </article>

          <article className="bento-card lg:col-span-2 bg-[#F3EBDD] border border-[#E2D6CA] rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 h-[240px] md:h-auto bg-[#EDE3D8]">
              {!imgErrors.sanctuary ? (
                <img
                  src="/src/assets/images/warm_pastel_sanctuary_1796367900965.jpg"
                  alt={copy.cards.lounge.alt}
                  referrerPolicy="no-referrer"
                  onError={() => markError('sanctuary')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#F3EBDD] text-sm text-[#695D56]">
                  {copy.cards.lounge.title}
                </div>
              )}
            </div>
            <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-center gap-3">
              <div className="flex items-center gap-2 text-xs text-[#695D56]">
                <span>{copy.cards.lounge.kickerLeft}</span>
                <span aria-hidden="true">·</span>
                <span>{copy.cards.lounge.kickerRight}</span>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-[#28211E]">
                {copy.cards.lounge.title}
              </h3>
              <p className="text-sm md:text-base text-[#5C5049] leading-relaxed">
                {copy.cards.lounge.body}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
