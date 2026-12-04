export type ClassLevel = 'All' | 'Foundation' | 'Dynamic' | 'Athletic';
export type DayFilter = 'Today' | 'Tomorrow' | 'Weekend';
export type BillingCadence = 'monthly' | 'quarterly';

export interface KineticPhase {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  springLoadKg: number;
  carriageOffsetPct: number;
  tempo: string;
  primaryFocus: string;
  biomechanicalNote: string;
}

export interface StudioClass {
  id: string;
  title: string;
  apparatus: string;
  level: Exclude<ClassLevel, 'All'>;
  day: DayFilter;
  time: string;
  durationMin: number;
  instructor: string;
  spotsLeft: number;
  totalSpots: number;
}

export interface MembershipPlan {
  id: string;
  name: string;
  summary: string;
  monthlyPriceIdr: number;
  sessionsPerMonth: string;
  featured: boolean;
  features: string[];
}

export interface BookingInput {
  fullName: string;
  email: string;
  experience: string;
  selectedId: string;
  bookingType: 'class' | 'plan' | 'trial';
}

export interface ValidationResult {
  valid: boolean;
  errors: {
    fullName?: string;
    email?: string;
  };
}

export const KINETIC_PHASES: KineticPhase[] = [
  {
    id: 'breath',
    index: '01',
    title: 'Diaphragmatic Priming',
    subtitle: 'Neutral spine & ribcage calibration',
    description:
      'Every sequence begins with lateral thoracic breathing on an unloaded titanium carriage, activating the transverse abdominis before external spring resistance engages.',
    springLoadKg: 12,
    carriageOffsetPct: 14,
    tempo: '4-2-4 Cadence',
    primaryFocus: 'Deep Core & Pelvic Floor',
    biomechanicalNote: 'Zero lumbar compression · Neutral sacrum alignment',
  },
  {
    id: 'tension',
    index: '02',
    title: 'Calibrated Spring Vector',
    subtitle: 'Eccentric load across linear bearings',
    description:
      'Dual-calibrated stainless springs deliver smooth, linear resistance throughout both concentric push and controlled eccentric return, eliminating momentum.',
    springLoadKg: 32,
    carriageOffsetPct: 48,
    tempo: '3-1-3 Glide',
    primaryFocus: 'Posterior Chain & Gluteus Medius',
    biomechanicalNote: 'Constant tension arc · 18-inch quiet rail travel',
  },
  {
    id: 'articulation',
    index: '03',
    title: 'Segmental Articulation',
    subtitle: 'Vertebra-by-vertebra decompression',
    description:
      'Guided footbar and loop geometry isolate thoracic rotation and segmental spinal flexion, restoring joint space between compressed lumbar and cervical discs.',
    springLoadKg: 24,
    carriageOffsetPct: 72,
    tempo: '2-2-4 Roll',
    primaryFocus: 'Thoracic Spine & Obliques',
    biomechanicalNote: 'Balanced bilateral load · 28° thoracic sweep',
  },
  {
    id: 'integration',
    index: '04',
    title: 'Standing Integration',
    subtitle: 'Unilateral balance & functional transfer',
    description:
      'Closing sequences shift onto the split-platform and carriage edge under heavy stabilizing tension, translating studio alignment into everyday upright posture.',
    springLoadKg: 46,
    carriageOffsetPct: 92,
    tempo: '2-1-2 Hold',
    primaryFocus: 'Full-Body Proprioception',
    biomechanicalNote: 'Asymmetric load challenge · Ankle-to-crown stacking',
  },
];

export const INITIAL_CLASSES: StudioClass[] = [
  {
    id: 'cls-1',
    title: 'Alinea Foundation Reformer',
    apparatus: 'Titanium Reformer',
    level: 'Foundation',
    day: 'Today',
    time: '07:00',
    durationMin: 50,
    instructor: 'Nadia Kusuma',
    spotsLeft: 3,
    totalSpots: 8,
  },
  {
    id: 'cls-2',
    title: 'Kinetic Precision Flow',
    apparatus: 'Titanium Reformer',
    level: 'Dynamic',
    day: 'Today',
    time: '09:30',
    durationMin: 50,
    instructor: 'Raka Mahendra',
    spotsLeft: 2,
    totalSpots: 8,
  },
  {
    id: 'cls-3',
    title: 'Cadillac Spinal Decompression',
    apparatus: 'Cadillac Tower',
    level: 'Foundation',
    day: 'Today',
    time: '12:15',
    durationMin: 50,
    instructor: 'Clara Halim',
    spotsLeft: 4,
    totalSpots: 6,
  },
  {
    id: 'cls-4',
    title: 'Athletic Spring Conditioning',
    apparatus: 'Reformer + Stability Chair',
    level: 'Athletic',
    day: 'Today',
    time: '18:00',
    durationMin: 50,
    instructor: 'Raka Mahendra',
    spotsLeft: 1,
    totalSpots: 8,
  },
  {
    id: 'cls-5',
    title: 'Morning Posture Architecture',
    apparatus: 'Titanium Reformer',
    level: 'Dynamic',
    day: 'Tomorrow',
    time: '07:30',
    durationMin: 50,
    instructor: 'Nadia Kusuma',
    spotsLeft: 5,
    totalSpots: 8,
  },
  {
    id: 'cls-6',
    title: 'Unilateral Power & Jumpboard',
    apparatus: 'Reformer + Jumpboard',
    level: 'Athletic',
    day: 'Tomorrow',
    time: '17:30',
    durationMin: 50,
    instructor: 'Dion Prakoso',
    spotsLeft: 3,
    totalSpots: 8,
  },
  {
    id: 'cls-7',
    title: 'Weekend Breath & Alignment',
    apparatus: 'Reformer + Ladder Barrel',
    level: 'Foundation',
    day: 'Weekend',
    time: '08:30',
    durationMin: 55,
    instructor: 'Clara Halim',
    spotsLeft: 4,
    totalSpots: 8,
  },
  {
    id: 'cls-8',
    title: 'Full Apparatus Studio Lab',
    apparatus: 'Reformer + Cadillac',
    level: 'Dynamic',
    day: 'Weekend',
    time: '10:30',
    durationMin: 55,
    instructor: 'Dion Prakoso',
    spotsLeft: 2,
    totalSpots: 6,
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'plan-essential',
    name: 'Cadence 4',
    summary: 'Consistent weekly spinal calibration for busy schedules.',
    monthlyPriceIdr: 1450000,
    sessionsPerMonth: '4 Sessions / month',
    featured: false,
    features: [
      '4 Reformer or Tower group classes monthly',
      'Postural baseline screening on first visit',
      'Complimentary grip socks & eucalyptus towel service',
    ],
  },
  {
    id: 'plan-architect',
    name: 'Kinetic 12',
    summary: 'Three structured sessions weekly for measurable core endurance.',
    monthlyPriceIdr: 3600000,
    sessionsPerMonth: '12 Sessions / month',
    featured: true,
    features: [
      '12 All-apparatus classes across Reformer, Chair & Cadillac',
      'Bi-monthly movement symmetry reassessment',
      '14-day priority booking window & 1 guest pass monthly',
    ],
  },
  {
    id: 'plan-unlimited',
    name: 'Studio Unlimited',
    summary: 'Daily movement access with recovery suite privileges.',
    monthlyPriceIdr: 5200000,
    sessionsPerMonth: 'Unlimited monthly access',
    featured: false,
    features: [
      'Unlimited daily Reformer, Cadillac & Athletic sessions',
      '1 Private 1-on-1 biomechanical tune-up each month',
      'Full access to acoustic breath & infrared recovery lounge',
    ],
  },
];

export function filterClasses(
  classes: StudioClass[],
  level: ClassLevel,
  day: DayFilter
): StudioClass[] {
  return classes.filter((item) => {
    const matchesDay = item.day === day;
    const matchesLevel = level === 'All' || item.level === level;
    return matchesDay && matchesLevel;
  });
}

export function calculateMembershipPrice(
  monthlyPriceIdr: number,
  cadence: BillingCadence
): { effectiveMonthlyIdr: number; savingsPct: number } {
  if (cadence === 'quarterly') {
    return {
      effectiveMonthlyIdr: Math.round(monthlyPriceIdr * 0.85),
      savingsPct: 15,
    };
  }
  return {
    effectiveMonthlyIdr: monthlyPriceIdr,
    savingsPct: 0,
  };
}

export function formatIdr(amount: number): string {
  return `IDR ${amount.toLocaleString('en-US')}`;
}

export function validateBookingInput(
  input: Pick<BookingInput, 'fullName' | 'email'>,
  lang: 'en' | 'id' = 'en'
): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();

  if (trimmedName.length < 2) {
    errors.fullName =
      lang === 'id'
        ? 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).'
        : 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email =
      lang === 'id'
        ? 'Mohon masukkan alamat email yang valid.'
        : 'Please enter a valid email address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export const STUDIO_DISPLAY_PHONE = '08123456789';
export const STUDIO_WHATSAPP_NUMBER = '628123456789';

export interface WhatsAppApplicantDetails {
  fullName: string;
  email: string;
  experience: string;
}

export type WhatsAppBookingPayload =
  | { kind: 'trial'; applicant?: WhatsAppApplicantDetails }
  | {
      kind: 'class';
      classTitle: string;
      dayLabel: string;
      time: string;
      apparatus: string;
      applicant?: WhatsAppApplicantDetails;
    }
  | {
      kind: 'plan';
      planName: string;
      cadenceLabel: string;
      priceLabel: string;
      applicant?: WhatsAppApplicantDetails;
    };

export function buildWhatsAppBookingUrl(
  payload: WhatsAppBookingPayload,
  lang: 'en' | 'id' = 'en'
): string {
  let message = '';

  if (payload.kind === 'trial') {
    message =
      lang === 'id'
        ? 'Halo ALINEA, saya ingin memesan Sesi Uji Coba Pilates (50 menit).'
        : 'Hi ALINEA, I would like to book an Intro Trial Pilates Session (50 min).';
  } else if (payload.kind === 'class') {
    message =
      lang === 'id'
        ? `Halo ALINEA, saya ingin memesan kelas ${payload.classTitle} (${payload.apparatus}) pada ${payload.dayLabel} pukul ${payload.time}.`
        : `Hi ALINEA, I would like to reserve ${payload.classTitle} (${payload.apparatus}) for ${payload.dayLabel} at ${payload.time}.`;
  } else {
    message =
      lang === 'id'
        ? `Halo ALINEA, saya tertarik mengaktifkan paket keanggotaan ${payload.planName} (${payload.cadenceLabel} - ${payload.priceLabel}).`
        : `Hi ALINEA, I would like to activate the ${payload.planName} membership (${payload.cadenceLabel} - ${payload.priceLabel}).`;
  }

  if (payload.applicant) {
    const { fullName, email, experience } = payload.applicant;
    const details =
      lang === 'id'
        ? `\n\nNama: ${fullName.trim()}\nEmail: ${email.trim()}\nPengalaman: ${experience}`
        : `\n\nName: ${fullName.trim()}\nEmail: ${email.trim()}\nExperience: ${experience}`;
    message += details;
  }

  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function reserveClassSpot(
  classes: StudioClass[],
  classId: string
): { updatedClasses: StudioClass[]; reservedClass: StudioClass | null } {
  let reservedClass: StudioClass | null = null;
  const updatedClasses = classes.map((cls) => {
    if (cls.id === classId && cls.spotsLeft > 0) {
      const updated = { ...cls, spotsLeft: cls.spotsLeft - 1 };
      reservedClass = updated;
      return updated;
    }
    return cls;
  });

  return { updatedClasses, reservedClass };
}
