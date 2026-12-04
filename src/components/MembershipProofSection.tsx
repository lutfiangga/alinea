import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import {
  BillingCadence,
  MEMBERSHIP_PLANS,
  MembershipPlan,
  calculateMembershipPrice,
  formatIdr,
} from '../utils/studioLogic';
import { createArchitecturalReveals } from '../utils/scrollAnimations';
import { TranslationContent } from '../utils/i18n';

interface MembershipProofSectionProps {
  copy: TranslationContent['membership'];
  onSelectPlan: (plan: MembershipPlan, cadence: BillingCadence) => void;
}

const TESTIMONIAL_BACKGROUNDS = ['bg-[#F2E4DC]', 'bg-[#E5ECE4]'];

export function MembershipProofSection({
  copy,
  onSelectPlan,
}: MembershipProofSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [cadence, setCadence] = useState<BillingCadence>('monthly');

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = createArchitecturalReveals(sectionRef.current, [
      { targets: '.proof-reveal', trigger: '.proof-block', y: 20, stagger: 0.08, start: 'top 84%' },
      { targets: '.outcome-card', trigger: '.outcomes-grid', y: 22, stagger: 0.09, start: 'top 84%' },
      { targets: '.testimonial-card', trigger: '.testimonials-grid', y: 24, stagger: 0.1, start: 'top 84%' },
      { targets: '.membership-reveal', trigger: '.membership-header', y: 20, stagger: 0.08, start: 'top 84%' },
      { targets: '.plan-card', trigger: '.plans-grid', y: 26, stagger: 0.1, start: 'top 82%' },
    ]);

    return () => ctx?.revert();
  }, []);

  return (
    <section
      id="membership"
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#FBF8F4] border-t border-[#E2D6CA]"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Quantitative Proof & Attributable Testimonials */}
        <div className="proof-block pb-16 mb-16 border-b border-[#E2D6CA]">
          <p className="proof-reveal text-xs font-medium tracking-wide text-[#695D56] mb-3">
            {copy.outcomesEyebrow}
          </p>
          <h2
            className="proof-reveal font-display font-semibold tracking-tight text-[#28211E] mb-10"
            style={{
              fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            {copy.outcomesHeading}
          </h2>

          <div className="outcomes-grid grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#E2D6CA]">
            {copy.outcomes.map((item) => (
              <div key={item.title} className="outcome-card flex flex-col gap-2">
                <span className="font-mono tabular-nums text-3xl md:text-4xl font-medium text-[#7D4E45]">
                  {item.metric}
                </span>
                <h3 className="font-display text-base font-semibold text-[#28211E]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C5049] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="testimonials-grid grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">
            {copy.testimonials.map((t, idx) => (
              <blockquote
                key={t.name}
                className={`testimonial-card p-7 md:p-8 ${TESTIMONIAL_BACKGROUNDS[idx % TESTIMONIAL_BACKGROUNDS.length]} border border-[#E2D6CA] rounded-3xl flex flex-col justify-between gap-5`}
              >
                <p className="text-sm md:text-base text-[#28211E] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer>
                  <div className="font-display text-sm font-semibold text-[#28211E]">
                    {t.name}
                  </div>
                  <div className="text-xs text-[#5C5049] mt-0.5">{t.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Membership Pricing */}
        <div className="membership-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="membership-reveal text-xs font-medium tracking-wide text-[#695D56] mb-3">
              {copy.plansEyebrow}
            </p>
            <h2
              className="membership-reveal font-display font-semibold tracking-tight text-[#28211E]"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              {copy.plansHeading}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Billing cadence"
            className="membership-reveal inline-flex items-center gap-1 p-1 bg-[#EAE0D6] rounded-full w-fit"
          >
            <button
              type="button"
              onClick={() => setCadence('monthly')}
              aria-pressed={cadence === 'monthly'}
              className={`px-4 py-2 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                cadence === 'monthly'
                  ? 'bg-[#FBF8F4] text-[#28211E] shadow-xs'
                  : 'text-[#695D56] hover:text-[#28211E]'
              }`}
            >
              {copy.monthlyBilling}
            </button>
            <button
              type="button"
              onClick={() => setCadence('quarterly')}
              aria-pressed={cadence === 'quarterly'}
              className={`px-4 py-2 text-xs font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                cadence === 'quarterly'
                  ? 'bg-[#FBF8F4] text-[#28211E] shadow-xs'
                  : 'text-[#695D56] hover:text-[#28211E]'
              }`}
            >
              {copy.quarterlyBilling}
            </button>
          </div>
        </div>

        <div className="plans-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const { effectiveMonthlyIdr, savingsPct } = calculateMembershipPrice(
              plan.monthlyPriceIdr,
              cadence
            );
            const localizedPlan = copy.plans[plan.id] ?? {
              name: plan.name,
              summary: plan.summary,
              sessionsPerMonth: plan.sessionsPerMonth,
              features: plan.features,
            };

            const cardTheme = plan.featured
              ? 'bg-[#28211E] text-[#F6F1EB] border-[#28211E]'
              : idx === 2
                ? 'bg-[#E5ECE4] text-[#28211E] border-[#D4DFD2]'
                : 'bg-[#F2E4DC] text-[#28211E] border-[#E2D6CA]';

            return (
              <article
                key={plan.id}
                data-testid={`plan-card-${plan.id}`}
                className={`plan-card rounded-3xl p-7 md:p-8 flex flex-col justify-between gap-8 border ${cardTheme}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span
                      className={`text-xs font-medium ${
                        plan.featured ? 'text-[#E8C5B8]' : 'text-[#5C5049]'
                      }`}
                    >
                      {localizedPlan.sessionsPerMonth}
                    </span>
                    {savingsPct > 0 && (
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          plan.featured ? 'text-[#C9D8C7]' : 'text-[#7D4E45]'
                        }`}
                      >
                        -{savingsPct}%
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-semibold">
                    {localizedPlan.name}
                  </h3>
                  <p
                    className={`text-sm mt-2 leading-relaxed ${
                      plan.featured ? 'text-[#DED3CA]' : 'text-[#5C5049]'
                    }`}
                  >
                    {localizedPlan.summary}
                  </p>

                  <div className="mt-6 pt-6 border-t border-current/10">
                    <div className="font-mono tabular-nums text-2xl md:text-3xl font-medium">
                      {formatIdr(effectiveMonthlyIdr)}
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        plan.featured ? 'text-[#BFB2A9]' : 'text-[#5C5049]'
                      }`}
                    >
                      {copy.perMonth}
                      {cadence === 'quarterly' ? copy.billedQuarterly : ''}
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-col gap-3">
                    {localizedPlan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.featured ? 'text-[#E8C5B8]' : 'text-[#7D4E45]'
                          }`}
                        />
                        <span className={plan.featured ? 'text-[#EFE6DF]' : 'text-[#3A312C]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan, cadence)}
                  className={`w-full py-3.5 px-4 text-sm font-medium rounded-full transition-colors duration-150 cursor-pointer ${
                    plan.featured
                      ? 'bg-[#7D4E45] hover:bg-[#8E5B51] text-white'
                      : 'bg-[#28211E] hover:bg-[#7D4E45] text-white'
                  }`}
                >
                  {copy.selectPlanPrefix} {localizedPlan.name}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
