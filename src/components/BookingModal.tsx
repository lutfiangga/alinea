import { useEffect, useState } from 'react';
import { ArrowRight, CircleCheck, X } from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  calculateMembershipPrice,
  formatIdr,
  validateBookingInput,
} from '../utils/studioLogic';
import { type Language, TRANSLATIONS } from '../utils/i18n';
import {
  closeBooking as onClose,
  confirmClass as onConfirmClass,
  openBooking,
  useBooking,
} from '../utils/bookingStore';

interface BookingModalProps {
  lang: Language;
}

export function BookingModal({ lang }: BookingModalProps) {
  const { booking: copy, schedule: scheduleCopy, membership: membershipCopy } = TRANSLATIONS[lang];
  const { target } = useBooking();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [experience, setExperience] = useState('New to Reformer');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    setFullName('');
    setEmail('');
    setExperience('New to Reformer');
    setErrors({});
    setWhatsappUrl(null);
  }, [target]);

  // Trial CTAs are server-rendered WhatsApp links; once hydrated, open the form instead.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!(e.target as Element).closest?.('[data-book-trial]')) return;
      e.preventDefault();
      openBooking({ type: 'trial' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [target]);

  if (!target) return null;

  let heading = copy.trialHeading;
  let summary = copy.trialSummary;

  if (target.type === 'class') {
    const localizedClass = scheduleCopy.classes[target.studioClass.id] ?? {
      title: target.studioClass.title,
      apparatus: target.studioClass.apparatus,
    };
    const localizedDay = scheduleCopy.days[target.studioClass.day];
    heading = `${copy.reservePrefix} ${localizedClass.title}`;
    summary = `${localizedDay} ${copy.atWord} ${target.studioClass.time} · ${localizedClass.apparatus}`;
  } else if (target.type === 'plan') {
    const localizedPlan = membershipCopy.plans[target.plan.id];
    const planName = localizedPlan?.name ?? target.plan.name;
    const { effectiveMonthlyIdr } = calculateMembershipPrice(
      target.plan.monthlyPriceIdr,
      target.cadence
    );
    const cadenceWord =
      target.cadence === 'quarterly' ? copy.quarterlyLabel : copy.monthlyLabel;
    heading = `${copy.activatePrefix} ${planName}`;
    summary = `${formatIdr(effectiveMonthlyIdr)} / ${cadenceWord}`;
  }

  const getLocalizedExperienceLabel = (val: string) =>
    copy.expOptions.find((opt) => opt.value === val)?.label ?? val;

  const buildPayloadUrl = () => {
    const applicant = {
      fullName,
      email,
      experience: getLocalizedExperienceLabel(experience),
    };

    if (target.type === 'trial') {
      return buildWhatsAppBookingUrl({ kind: 'trial', applicant }, lang);
    }

    if (target.type === 'class') {
      const localizedClass = scheduleCopy.classes[target.studioClass.id] ?? {
        title: target.studioClass.title,
        apparatus: target.studioClass.apparatus,
      };
      return buildWhatsAppBookingUrl(
        {
          kind: 'class',
          classTitle: localizedClass.title,
          dayLabel: scheduleCopy.days[target.studioClass.day],
          time: target.studioClass.time,
          apparatus: localizedClass.apparatus,
          applicant,
        },
        lang
      );
    }

    const localizedPlan = membershipCopy.plans[target.plan.id];
    const planName = localizedPlan?.name ?? target.plan.name;
    const { effectiveMonthlyIdr } = calculateMembershipPrice(
      target.plan.monthlyPriceIdr,
      target.cadence
    );
    const cadenceLabel =
      target.cadence === 'quarterly'
        ? membershipCopy.quarterlyBilling
        : membershipCopy.monthlyBilling;

    return buildWhatsAppBookingUrl(
      {
        kind: 'plan',
        planName,
        cadenceLabel,
        priceLabel: formatIdr(effectiveMonthlyIdr),
        applicant,
      },
      lang
    );
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateBookingInput({ fullName, email }, lang);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    if (target.type === 'class') {
      onConfirmClass(target.studioClass.id);
    }

    const generatedUrl = buildPayloadUrl();
    setWhatsappUrl(generatedUrl);

    // Trigger direct redirect to WhatsApp in a new tab without using window.open
    const anchor = document.createElement('a');
    anchor.href = generatedUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#28211E]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="w-full max-w-md bg-[#FBF8F4] border border-[#E2D6CA] rounded-3xl p-6 md:p-8 shadow-xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeAria}
          className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center rounded-full text-[#695D56] hover:text-[#28211E] hover:bg-[#EFE6DF] transition-colors cursor-pointer"
        >
          <X aria-hidden="true" className="w-4 h-4" />
        </button>

        {whatsappUrl ? (
          <div className="py-4 text-center flex flex-col items-center gap-4">
            <CircleCheck aria-hidden="true" className="w-10 h-10 text-[#7D4E45]" />
            <div>
              <h3
                id="booking-modal-title"
                className="font-display text-xl font-semibold text-[#28211E]"
              >
                {copy.confirmedTitle}
              </h3>
              <p className="text-sm text-[#5C5049] mt-2 leading-relaxed">
                {copy.confirmedPrefix}{' '}
                <span className="font-medium text-[#28211E]">{fullName.trim()}</span>.{' '}
                {copy.confirmedSuffix}
              </p>
            </div>

            <div className="mt-2 w-full flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-redirect-link"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 text-sm font-medium text-white bg-[#7D4E45] hover:bg-[#6A4038] rounded-full transition-colors duration-150"
              >
                <span>{copy.whatsappCta}</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-6 text-xs font-medium text-[#695D56] hover:text-[#28211E] rounded-full transition-colors cursor-pointer"
              >
                {copy.doneBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="pr-8">
              <h3
                id="booking-modal-title"
                className="font-display text-xl font-semibold text-[#28211E]"
              >
                {heading}
              </h3>
              <p className="text-xs font-mono text-[#7D4E45] mt-1">{summary}</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-name" className="text-xs font-medium text-[#28211E]">
                {copy.nameLabel}
              </label>
              <input
                id="booking-name"
                type="text"
                autoComplete="name"
                autoFocus
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder={copy.namePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DED2C6] rounded-xl text-[#28211E] focus:outline-none focus:border-[#7D4E45]"
              />
              {errors.fullName && (
                <p role="alert" className="text-xs text-[#9E3F35]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-email" className="text-xs font-medium text-[#28211E]">
                {copy.emailLabel}
              </label>
              <input
                id="booking-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder={copy.emailPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DED2C6] rounded-xl text-[#28211E] focus:outline-none focus:border-[#7D4E45]"
              />
              {errors.email && (
                <p role="alert" className="text-xs text-[#9E3F35]">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-exp" className="text-xs font-medium text-[#28211E]">
                {copy.expLabel}
              </label>
              <select
                id="booking-exp"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DED2C6] rounded-xl text-[#28211E] focus:outline-none focus:border-[#7D4E45]"
              >
                {copy.expOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-[#695D56] hover:text-[#28211E] cursor-pointer"
              >
                {copy.cancelBtn}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7D4E45] hover:bg-[#6A4038] rounded-full transition-colors duration-150 cursor-pointer"
              >
                <span>{copy.confirmBtn}</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
