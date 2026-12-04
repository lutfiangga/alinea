import type { ClassLevel, DayFilter } from './studioLogic';

export type Language = 'en' | 'id';

export interface LocalizedPhaseCopy {
  title: string;
  subtitle: string;
  description: string;
  tempo: string;
  primaryFocus: string;
  biomechanicalNote: string;
}

export interface TranslationContent {
  nav: {
    method: string;
    apparatus: string;
    schedule: string;
    membership: string;
    bookTrial: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    imgAlt: string;
    fallbackTitle: string;
    fallbackSub: string;
    specs: { value: string; label: string }[];
  };
  kinetic: {
    eyebrow: string;
    heading: string;
    description: string;
    schematicLabel: string;
    travelLabel: string;
    springLoadLabel: string;
    calibratedUnit: string;
    tempoLabel: string;
    focusLabel: string;
    phasePrefix: string;
    phases: Record<string, LocalizedPhaseCopy>;
  };
  apparatus: {
    eyebrow: string;
    heading: string;
    description: string;
    cards: {
      reformer: {
        kickerLeft: string;
        kickerRight: string;
        title: string;
        body: string;
        alt: string;
      };
      cadillac: {
        kickerLeft: string;
        kickerRight: string;
        title: string;
        body: string;
        alt: string;
      };
      chair: {
        kickerLeft: string;
        kickerRight: string;
        title: string;
        body: string;
      };
      lounge: {
        kickerLeft: string;
        kickerRight: string;
        title: string;
        body: string;
        alt: string;
      };
    };
  };
  atmosphere: {
    eyebrow: string;
    heading: string;
    description: string;
    frames: {
      index: string;
      kicker: string;
      title: string;
      detail: string;
      metric: string;
      alt: string;
    }[];
  };
  schedule: {
    eyebrow: string;
    heading: string;
    reservedLabel: string;
    days: Record<DayFilter, string>;
    levels: Record<ClassLevel, string>;
    minLabel: string;
    coachPrefix: string;
    spotsOpen: (left: number, total: number) => string;
    reserveBtn: string;
    reservedBtn: string;
    fullBtn: string;
    emptyTitle: (level: string, day: string) => string;
    emptySubtitle: string;
    resetFilterBtn: string;
    classes: Record<string, { title: string; apparatus: string }>;
  };
  membership: {
    outcomesEyebrow: string;
    outcomesHeading: string;
    outcomes: { metric: string; title: string; detail: string }[];
    testimonials: { quote: string; name: string; role: string }[];
    plansEyebrow: string;
    plansHeading: string;
    monthlyBilling: string;
    quarterlyBilling: string;
    perMonth: string;
    billedQuarterly: string;
    selectPlanPrefix: string;
    plans: Record<
      string,
      {
        name: string;
        summary: string;
        sessionsPerMonth: string;
        features: string[];
      }
    >;
  };
  booking: {
    reservePrefix: string;
    activatePrefix: string;
    trialHeading: string;
    trialSummary: string;
    atWord: string;
    monthlyLabel: string;
    quarterlyLabel: string;
    confirmedTitle: string;
    confirmedPrefix: string;
    confirmedSuffix: string;
    doneBtn: string;
    whatsappCta: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    expLabel: string;
    expOptions: { value: string; label: string }[];
    cancelBtn: string;
    confirmBtn: string;
    closeAria: string;
  };
  footer: {
    tagline: string;
    studioCol: string;
    locationCol: string;
    contactCol: string;
    hours: string;
    copyright: string;
    gripSocksNote: string;
    languageLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      method: 'Method',
      apparatus: 'Apparatus',
      schedule: 'Schedule',
      membership: 'Membership',
      bookTrial: 'Book Trial Session',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Senopati Sanctuary, Jakarta · 06:00 – 21:00 Daily',
      headline: 'Sculpted Strength, Softened by Precision.',
      body: 'A sunlit warm-pastel Pilates sanctuary uniting sculptural oak-and-champagne reformers, breath-paced spring resistance, and restorative spinal flow.',
      primaryCta: 'Book Trial Session',
      secondaryCta: 'Explore the Method',
      imgAlt:
        'ALINEA sunlit warm-pastel Pilates sanctuary with curved limewash arches and maple reformers',
      fallbackTitle: 'ALINEA Sunlit Sanctuary',
      fallbackSub: 'Eight Custom Maple & Champagne Reformers',
      specs: [
        { value: '8 Stations', label: 'Maple & Champagne Reformers' },
        { value: '12 – 54 kg', label: 'Soft-Tension Spring Calibration' },
        { value: '1 : 6', label: 'Intimate Instructor Ratio' },
        { value: '50 min', label: 'Breath-Led Reformer Flow' },
      ],
    },
    kinetic: {
      eyebrow: 'Four-Phase Movement Architecture',
      heading: 'The Kinetic Sequence',
      description:
        'Scroll through the four biomechanical phases or select any stage below to inspect carriage glide and soft-tension spring geometry.',
      schematicLabel: 'Active Phase Schematic',
      travelLabel: 'Travel',
      springLoadLabel: 'Spring Load',
      calibratedUnit: 'kg Calibrated',
      tempoLabel: 'Breath & Tempo',
      focusLabel: 'Primary Focus',
      phasePrefix: 'Phase',
      phases: {
        breath: {
          title: 'Diaphragmatic Priming',
          subtitle: 'Neutral spine & ribcage calibration',
          description:
            'Every sequence begins with lateral thoracic breathing on an unloaded carriage, activating the transverse abdominis before external spring resistance engages.',
          tempo: '4-2-4 Cadence',
          primaryFocus: 'Deep Core & Pelvic Floor',
          biomechanicalNote: 'Zero lumbar compression · Neutral sacrum alignment',
        },
        tension: {
          title: 'Calibrated Spring Vector',
          subtitle: 'Eccentric load across linear bearings',
          description:
            'Dual-calibrated stainless springs deliver smooth, linear resistance throughout both concentric push and controlled eccentric return, eliminating momentum.',
          tempo: '3-1-3 Glide',
          primaryFocus: 'Posterior Chain & Gluteus Medius',
          biomechanicalNote: 'Constant tension arc · 18-inch quiet rail travel',
        },
        articulation: {
          title: 'Segmental Articulation',
          subtitle: 'Vertebra-by-vertebra decompression',
          description:
            'Guided footbar and loop geometry isolate thoracic rotation and segmental spinal flexion, restoring joint space between compressed lumbar and cervical discs.',
          tempo: '2-2-4 Roll',
          primaryFocus: 'Thoracic Spine & Obliques',
          biomechanicalNote: 'Balanced bilateral load · 28° thoracic sweep',
        },
        integration: {
          title: 'Standing Integration',
          subtitle: 'Unilateral balance & functional transfer',
          description:
            'Closing sequences shift onto the split-platform and carriage edge under heavy stabilizing tension, translating studio alignment into everyday upright posture.',
          tempo: '2-1-2 Hold',
          primaryFocus: 'Full-Body Proprioception',
          biomechanicalNote: 'Asymmetric load challenge · Ankle-to-crown stacking',
        },
      },
    },
    apparatus: {
      eyebrow: 'Engineered Warmth & Tactility',
      heading: 'Sculpted Apparatus & Sanctuary',
      description:
        'Every machine blends cashmere-toned upholstery, pale maple joinery, and quiet champagne-metal tracks tuned weekly for fluid movement.',
      cards: {
        reformer: {
          kickerLeft: '01. Primary Apparatus',
          kickerRight: '5-Spring Whisper Rail',
          title: 'Cashmere & Champagne Reformers',
          body: 'Satin-anodized champagne rails paired with graduated ivory springs create seamless resistance arcs without sudden recoil or mechanical noise.',
          alt: 'Sculpted cashmere-beige Pilates reformer carriage with champagne-aluminum rails',
        },
        cadillac: {
          kickerLeft: '02. Overhead Suspension',
          kickerRight: '360° Oak Frame',
          title: 'Cadillac Trapeze System',
          body: 'Graceful thoracic opening, shoulder stability, and assisted inversion arcs in natural sunlit plaster suites.',
          alt: 'Pilates practitioner performing graceful spinal arc on warm-oak Cadillac tower',
        },
        chair: {
          kickerLeft: '03. Unilateral & Arc Control',
          kickerRight: 'Split-Pedal',
          title: 'Stability Chair & Barrel',
          body: 'Dual pedals balance left-to-right hip strength while curved maple barrels gently decompress the lumbar spine.',
        },
        lounge: {
          kickerLeft: '04. Post-Session Ritual',
          kickerRight: 'Travertine & Sage Ceramic',
          title: 'Cove-Lit Recovery Lounge',
          body: 'Transition gently from movement into warm plaster arches stocked with chilled botanical infusions, linen towels, and restorative seating.',
          alt: 'ALINEA curved plaster recovery lounge with sage ceramic tiles and blush banquettes',
        },
      },
    },
    atmosphere: {
      eyebrow: 'Materiality & Warm Pastel Palette',
      heading: 'Designed Around Calm Focus',
      description:
        'Warm limewash plaster, soft sage linen, and champagne metal finishes invite steady breathwork.',
      frames: [
        {
          index: '01',
          kicker: '01. Studio Texture',
          title: 'Sunlit Limewash Arches',
          detail:
            'Curved mineral plaster softens natural morning light and calms visual overstimulation.',
          metric: '38 dB Quiet Floor',
          alt: 'Warm golden light entering arched limewash studio windows',
        },
        {
          index: '02',
          kicker: '02. Studio Texture',
          title: 'Champagne & Cashmere Rails',
          detail:
            'Satin-anodized champagne tracks glide smoothly beneath cashmere-soft upholstery.',
          metric: '0.2 mm Rail Tolerance',
          alt: 'Cashmere-beige reformer carriage and brushed champagne rails',
        },
        {
          index: '03',
          kicker: '03. Studio Texture',
          title: 'Warm Oak Suspension',
          detail:
            'Natural ash-oak frames paired with matte brass hardware bring tactile warmth to spinal arcs.',
          metric: '360° Overhead Arc',
          alt: 'Pilates practitioner extending spine on oak and brass Cadillac tower',
        },
        {
          index: '04',
          kicker: '04. Studio Texture',
          title: 'Travertine & Sage Suite',
          detail:
            'Post-session cove lighting, sage ceramic alcoves, and warm linen seating slow your breath.',
          metric: '15 min Lounge Ritual',
          alt: 'Curved pastel recovery lounge with sage tiles and warm linear cove light',
        },
      ],
    },
    schedule: {
      eyebrow: 'Daily Studio Timetable · Max 8 Reformers',
      heading: 'Reserve Your Reformer Station',
      reservedLabel: 'Reserved Sessions',
      days: {
        Today: 'Today',
        Tomorrow: 'Tomorrow',
        Weekend: 'Weekend',
      },
      levels: {
        All: 'All Levels',
        Foundation: 'Foundation',
        Dynamic: 'Dynamic',
        Athletic: 'Athletic',
      },
      minLabel: 'min',
      coachPrefix: 'Coach',
      spotsOpen: (left, total) => `${left} of ${total} spots open`,
      reserveBtn: 'Reserve',
      reservedBtn: 'Reserved',
      fullBtn: 'Full',
      emptyTitle: (level, day) => `No ${level} sessions scheduled for ${day}.`,
      emptySubtitle:
        'Switch to All Levels or explore Tomorrow to view available reformer stations.',
      resetFilterBtn: 'Show All Levels',
      classes: {
        'cls-1': { title: 'Alinea Foundation Reformer', apparatus: 'Champagne Reformer' },
        'cls-2': { title: 'Kinetic Precision Flow', apparatus: 'Champagne Reformer' },
        'cls-3': { title: 'Cadillac Spinal Decompression', apparatus: 'Oak Cadillac Tower' },
        'cls-4': { title: 'Athletic Spring Conditioning', apparatus: 'Reformer + Stability Chair' },
        'cls-5': { title: 'Morning Posture Architecture', apparatus: 'Champagne Reformer' },
        'cls-6': { title: 'Unilateral Power & Jumpboard', apparatus: 'Reformer + Jumpboard' },
        'cls-7': { title: 'Weekend Breath & Alignment', apparatus: 'Reformer + Ladder Barrel' },
        'cls-8': { title: 'Full Apparatus Studio Lab', apparatus: 'Reformer + Cadillac' },
      },
    },
    membership: {
      outcomesEyebrow: 'Measured Member Outcomes',
      outcomesHeading: 'Gentle Consistency, Documented Results',
      outcomes: [
        {
          metric: '+38%',
          title: 'Core Endurance Gain in 8 Weeks',
          detail:
            'Measured across 140 members completing 2+ weekly reformer sessions via plank-hold baseline.',
        },
        {
          metric: '94%',
          title: 'Postural Alignment Improvement',
          detail:
            'Reduction in forward-head and anterior pelvic tilt fatigue reported after 12 studio sessions.',
        },
        {
          metric: '4.9 / 5',
          title: 'Average Coaching Score',
          detail: 'Evaluated across 620 verified member sessions with tactile alignment cueing.',
        },
      ],
      testimonials: [
        {
          quote:
            'After six months of desk-induced lower back stiffness, shifting to two Kinetic Reformer classes weekly eliminated morning lumbar tightness and improved my half-marathon cadence.',
          name: 'dr. Clarissa Wibowo',
          role: 'Orthopedic Resident, RS Premier Bintaro',
        },
        {
          quote:
            'Unlike loud choreography studios, every spring change here feels gentle and intentional. Within ten weeks my shoulder stability and posture felt noticeably taller.',
          name: 'Kevin Tanuwijaya',
          role: 'Principal Architect, Studio Karsa Jakarta',
        },
      ],
      plansEyebrow: 'Studio Memberships',
      plansHeading: 'Structured Cadence Plans',
      monthlyBilling: 'Monthly Billing',
      quarterlyBilling: 'Quarterly · Save 15%',
      perMonth: 'per month',
      billedQuarterly: ', billed quarterly',
      selectPlanPrefix: 'Select',
      plans: {
        'plan-essential': {
          name: 'Cadence 4',
          summary: 'Consistent weekly spinal calibration for busy schedules.',
          sessionsPerMonth: '4 Sessions / month',
          features: [
            '4 Reformer or Tower group classes monthly',
            'Postural baseline screening on first visit',
            'Complimentary grip socks & eucalyptus towel service',
          ],
        },
        'plan-architect': {
          name: 'Kinetic 12',
          summary: 'Three structured sessions weekly for measurable core endurance.',
          sessionsPerMonth: '12 Sessions / month',
          features: [
            '12 All-apparatus classes across Reformer, Chair & Cadillac',
            'Bi-monthly movement symmetry reassessment',
            '14-day priority booking window & 1 guest pass monthly',
          ],
        },
        'plan-unlimited': {
          name: 'Studio Unlimited',
          summary: 'Daily movement access with recovery suite privileges.',
          sessionsPerMonth: 'Unlimited monthly access',
          features: [
            'Unlimited daily Reformer, Cadillac & Athletic sessions',
            '1 Private 1-on-1 biomechanical tune-up each month',
            'Full access to acoustic breath & infrared recovery lounge',
          ],
        },
      },
    },
    booking: {
      reservePrefix: 'Reserve',
      activatePrefix: 'Activate',
      trialHeading: 'Book Intro Trial Session',
      trialSummary:
        '50-minute 1-on-1 postural screening + guided Reformer calibration · IDR 380,000',
      atWord: 'at',
      monthlyLabel: 'monthly',
      quarterlyLabel: 'quarterly',
      confirmedTitle: 'Ready to Send via WhatsApp',
      confirmedPrefix: 'Thank you,',
      confirmedSuffix:
        'If WhatsApp did not open automatically, click the button below to send your booking details to 08123456789.',
      doneBtn: 'Done',
      whatsappCta: 'Open WhatsApp Now',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Nadia Hartono',
      emailLabel: 'Email Address',
      emailPlaceholder: 'nadia@example.com',
      expLabel: 'Reformer Experience',
      expOptions: [
        { value: 'New to Reformer', label: 'New to Reformer Pilates' },
        { value: 'Intermediate', label: 'Intermediate (10+ sessions)' },
        { value: 'Athletic', label: 'Athletic / Advanced Practitioner' },
      ],
      cancelBtn: 'Cancel',
      confirmBtn: 'Continue to WhatsApp',
      closeAria: 'Close booking dialog',
    },
    footer: {
      tagline:
        'Warm-pastel reformer Pilates sanctuary focused on spinal fluidity, gentle spring calibration, and restorative breathwork.',
      studioCol: 'Studio',
      locationCol: 'Location',
      contactCol: 'Contact',
      hours: '06:00 – 21:00 Daily',
      copyright: '© 2026 ALINEA Movement Studio. All rights reserved.',
      gripSocksNote: 'Grip socks required for all reformer sessions.',
      languageLabel: 'Language',
    },
  },
  id: {
    nav: {
      method: 'Metode',
      apparatus: 'Alat',
      schedule: 'Jadwal',
      membership: 'Keanggotaan',
      bookTrial: 'Pesan Sesi Uji Coba',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
    },
    hero: {
      eyebrow: 'Senopati Sanctuary, Jakarta · 06:00 – 21:00 Setiap Hari',
      headline: 'Kekuatan Terbentuk, Lembut dalam Presisi.',
      body: 'Sanctuary Pilates bernuansa pastel hangat dengan cahaya alami yang memadukan reformer kayu ek-sampanye, resistansi pegas terkalibrasi, dan aliran gerak tulang belakang.',
      primaryCta: 'Pesan Sesi Uji Coba',
      secondaryCta: 'Jelajahi Metode',
      imgAlt:
        'Studio Pilates ALINEA bernuansa pastel hangat dengan lengkungan plaster dan reformer kayu maple',
      fallbackTitle: 'Sanctuary ALINEA Senopati',
      fallbackSub: 'Delapan Reformer Maple & Sampanye Kustom',
      specs: [
        { value: '8 Stasiun', label: 'Reformer Maple & Sampanye' },
        { value: '12 – 54 kg', label: 'Kalibrasi Pegas Lembut' },
        { value: '1 : 6', label: 'Rasio Maksimal Pelatih' },
        { value: '50 mnt', label: 'Aliran Gerak Berbasis Napas' },
      ],
    },
    kinetic: {
      eyebrow: 'Arsitektur Gerak Empat Fase',
      heading: 'Sekuens Kinetik',
      description:
        'Gulir halaman untuk menelusuri empat fase biomekanik atau pilih tahap di bawah guna melihat pergeseran carriage dan geometri pegas.',
      schematicLabel: 'Skematik Fase Aktif',
      travelLabel: 'Jarak',
      springLoadLabel: 'Beban Pegas',
      calibratedUnit: 'kg Terkalibrasi',
      tempoLabel: 'Napas & Tempo',
      focusLabel: 'Fokus Utama',
      phasePrefix: 'Fase',
      phases: {
        breath: {
          title: 'Aktivasi Diafragma',
          subtitle: 'Penyelarasan tulang belakang & rusuk netral',
          description:
            'Setiap sesi dimulai dengan pernapasan toraks lateral di atas carriage tanpa beban, mengaktifkan otot inti terdalam sebelum resistansi pegas bekerja.',
          tempo: 'Ritme 4-2-4',
          primaryFocus: 'Otot Inti & Dasar Panggul',
          biomechanicalNote: 'Tanpa kompresi pinggang · Sakrum sejajar netral',
        },
        tension: {
          title: 'Vektor Pegas Terkalibrasi',
          subtitle: 'Kontrol eksentrik pada rel linear senyap',
          description:
            'Pegas baja tahan karat ganda menghasilkan resistansi halus saat dorongan konsentrik maupun tarikan balik terkontrol tanpa hentakan.',
          tempo: 'Luncur 3-1-3',
          primaryFocus: 'Rantai Posterior & Gluteus',
          biomechanicalNote: 'Lengkung tegangan konstan · Rel halus 18 inci',
        },
        articulation: {
          title: 'Artikulasi Segmental',
          subtitle: 'Dekompresi ruas demi ruas tulang belakang',
          description:
            'Geometri footbar dan tali mengisolasi rotasi dada serta fleksi tulang belakang bertahap untuk memberi ruang sehat di antara ruas sendi.',
          tempo: 'Gulung 2-2-4',
          primaryFocus: 'Toraks & Otot Oblik',
          biomechanicalNote: 'Beban bilateral seimbang · Rentang dada 28°',
        },
        integration: {
          title: 'Integrasi Berdiri',
          subtitle: 'Keseimbangan unilateral & postur harian',
          description:
            'Rangkaian penutup berpindah ke posisi berdiri dengan tegangan penstabil, menyalurkan kesadaran postur studio ke aktivitas harian Anda.',
          tempo: 'Tahan 2-1-2',
          primaryFocus: 'Propriosepsi Seluruh Tubuh',
          biomechanicalNote: 'Tantangan beban asimetris · Keselarasan penuh',
        },
      },
    },
    apparatus: {
      eyebrow: 'Kehangatan & Presisi Taktil',
      heading: 'Alat Terkurasi & Ruang Pemulihan',
      description:
        'Setiap alat memadukan pelapis kasmir lembut, sambungan kayu maple pucat, dan rel logam sampanye senyap yang dikalibrasi setiap minggu.',
      cards: {
        reformer: {
          kickerLeft: '01. Alat Utama',
          kickerRight: 'Rel Senyap 5-Pegas',
          title: 'Reformer Kasmir & Sampanye',
          body: 'Rel sampanye berlapis satin dengan lima tingkat pegas gading menghasilkan transisi beban mulus tanpa suara atau pantulan mendadak.',
          alt: 'Detail carriage reformer Pilates berwarna kasmir lembut dengan rel aluminium sampanye',
        },
        cadillac: {
          kickerLeft: '02. Suspensi Atas',
          kickerRight: 'Rangka Ek 360°',
          title: 'Sistem Trapeze Cadillac',
          body: 'Pembukaan dada yang anggun, stabilitas bahu, dan lengkung ekstensi terbantu di ruang plaster bermandikan cahaya alami.',
          alt: 'Praktisi Pilates melakukan ekstensi tulang belakang anggun pada Cadillac kayu ek',
        },
        chair: {
          kickerLeft: '03. Kontrol Unilateral',
          kickerRight: 'Pedal Ganda',
          title: 'Stability Chair & Barrel',
          body: 'Pedal ganda independen menyeimbangkan kekuatan pinggul kanan-kiri sementara barrel maple melonggarkan otot fleksor.',
        },
        lounge: {
          kickerLeft: '04. Ritual Pasca-Sesi',
          kickerRight: 'Travertine & Keramik Sage',
          title: 'Lounge Pemulihan Cahaya Lembut',
          body: 'Beralih perlahan dari latihan ke ruang lengkung plaster hangat dengan sajian infus botani dingin, handuk linen, dan area relaksasi tenang.',
          alt: 'Lounge pemulihan bernuansa pastel hangat dengan keramik sage dan sofa linen lembut',
        },
      },
    },
    atmosphere: {
      eyebrow: 'Materialitas & Palet Pastel Hangat',
      heading: 'Dirancang untuk Fokus Tenang',
      description:
        'Plaster kapur hangat, linen sage lembut, dan sentuhan logam sampanye mengundang ritme napas yang stabil.',
      frames: [
        {
          index: '01',
          kicker: '01. Tekstur Ruang',
          title: 'Lengkungan Plaster Cahaya Pagi',
          detail:
            'Dinding mineral melengkung melembutkan cahaya matahari pagi dan meredam stimulasi visual berlebih.',
          metric: 'Lantai Senyap 38 dB',
          alt: 'Cahaya pagi hangat masuk melalui jendela lengkung studio plaster',
        },
        {
          index: '02',
          kicker: '02. Tekstur Ruang',
          title: 'Rel Sampanye & Pelapis Kasmir',
          detail:
            'Rel sampanye satin meluncur mulus di bawah bantalan pelapis bertekstur kasmir lembut.',
          metric: 'Toleransi Rel 0.2 mm',
          alt: 'Bantalan reformer warna kasmir dan rel logam sampanye',
        },
        {
          index: '03',
          kicker: '03. Tekstur Ruang',
          title: 'Suspensi Kayu Ek Hangat',
          detail:
            'Rangka kayu ek alami dengan detail kuningan matte menghadirkan kehangatan taktil saat ekstensi.',
          metric: 'Lengkung 360°',
          alt: 'Praktisi Pilates melakukan peregangan di atas menara Cadillac kayu ek',
        },
        {
          index: '04',
          kicker: '04. Tekstur Ruang',
          title: 'Suite Travertine & Sage',
          detail:
            'Pencahayaan tersembunyi pasca-latihan, ceruk keramik sage, dan bangku linen menenangkan sistem saraf.',
          metric: '15 mnt Ritual Tenang',
          alt: 'Ruang santai pastel melengkung dengan keramik sage dan cahaya hangat',
        },
      ],
    },
    schedule: {
      eyebrow: 'Jadwal Harian Studio · Maks 8 Reformer',
      heading: 'Pesan Stasiun Reformer Anda',
      reservedLabel: 'Sesi Terpesan',
      days: {
        Today: 'Hari Ini',
        Tomorrow: 'Besok',
        Weekend: 'Akhir Pekan',
      },
      levels: {
        All: 'Semua Level',
        Foundation: 'Dasar',
        Dynamic: 'Dinamis',
        Athletic: 'Atletik',
      },
      minLabel: 'mnt',
      coachPrefix: 'Pelatih',
      spotsOpen: (left, total) => `${left} dari ${total} tempat tersedia`,
      reserveBtn: 'Pesan',
      reservedBtn: 'Terpesan',
      fullBtn: 'Penuh',
      emptyTitle: (level, day) => `Tidak ada sesi ${level} untuk jadwal ${day}.`,
      emptySubtitle:
        'Pilih Semua Level atau lihat jadwal Besok untuk menemukan stasiun reformer yang tersedia.',
      resetFilterBtn: 'Tampilkan Semua Level',
      classes: {
        'cls-1': { title: 'Alinea Foundation Reformer', apparatus: 'Reformer Sampanye' },
        'cls-2': { title: 'Kinetic Precision Flow', apparatus: 'Reformer Sampanye' },
        'cls-3': { title: 'Dekompresi Tulang Belakang Cadillac', apparatus: 'Menara Cadillac Ek' },
        'cls-4': { title: 'Kondisioning Pegas Atletik', apparatus: 'Reformer + Stability Chair' },
        'cls-5': { title: 'Arsitektur Postur Pagi', apparatus: 'Reformer Sampanye' },
        'cls-6': { title: 'Tenaga Unilateral & Jumpboard', apparatus: 'Reformer + Jumpboard' },
        'cls-7': { title: 'Napas & Keselarasan Akhir Pekan', apparatus: 'Reformer + Ladder Barrel' },
        'cls-8': { title: 'Lab Studio Alat Lengkap', apparatus: 'Reformer + Cadillac' },
      },
    },
    membership: {
      outcomesEyebrow: 'Hasil Terukur Anggota',
      outcomesHeading: 'Konsistensi Lembut, Hasil Nyata',
      outcomes: [
        {
          metric: '+38%',
          title: 'Daya Tahan Inti dalam 8 Minggu',
          detail:
            'Diukur pada 140 anggota yang mengikuti minimal 2 sesi reformer per minggu melalui uji baseline.',
        },
        {
          metric: '94%',
          title: 'Perbaikan Keselarasan Postur',
          detail:
            'Penurunan keluhan leher dan punggung bawah yang dilaporkan setelah 12 sesi di studio.',
        },
        {
          metric: '4.9 / 5',
          title: 'Skor Rata-Rata Kepelatihan',
          detail:
            'Dinilai dari 620 sesi terverifikasi dengan panduan koreksi postur personal.',
        },
      ],
      testimonials: [
        {
          quote:
            'Setelah enam bulan punggung bawah kaku karena duduk bekerja, mengikuti dua kelas Kinetic Reformer per minggu menghilangkan rasa tegang pagi hari dan memperbaiki ritme lari saya.',
          name: 'dr. Clarissa Wibowo',
          role: 'Residen Ortopedi, RS Premier Bintaro',
        },
        {
          quote:
            'Berbeda dari studio musik keras, setiap perubahan pegas di sini terasa lembut dan penuh tujuan. Dalam sepuluh minggu stabilitas bahu dan postur saya jauh lebih tegap.',
          name: 'Kevin Tanuwijaya',
          role: 'Principal Architect, Studio Karsa Jakarta',
        },
      ],
      plansEyebrow: 'Keanggotaan Studio',
      plansHeading: 'Paket Ritme Latihan',
      monthlyBilling: 'Tagihan Bulanan',
      quarterlyBilling: 'Triwulan · Hemat 15%',
      perMonth: 'per bulan',
      billedQuarterly: ', ditagih per 3 bulan',
      selectPlanPrefix: 'Pilih',
      plans: {
        'plan-essential': {
          name: 'Cadence 4',
          summary: 'Kalibrasi tulang belakang mingguan yang konsisten untuk jadwal padat.',
          sessionsPerMonth: '4 Sesi / bulan',
          features: [
            '4 kelas grup Reformer atau Tower setiap bulan',
            'Evaluasi postur dasar pada kunjungan pertama',
            'Gratis kaus kaki grip & layanan handuk eukaliptus',
          ],
        },
        'plan-architect': {
          name: 'Kinetic 12',
          summary: 'Tiga sesi terstruktur per minggu untuk daya tahan inti yang terukur.',
          sessionsPerMonth: '12 Sesi / bulan',
          features: [
            '12 kelas seluruh alat mencakup Reformer, Chair & Cadillac',
            'Evaluasi ulang simetri gerak setiap dua bulan',
            'Akses pesan prioritas 14 hari & 1 tiket tamu per bulan',
          ],
        },
        'plan-unlimited': {
          name: 'Studio Unlimited',
          summary: 'Akses latihan harian lengkap dengan fasilitas ruang pemulihan.',
          sessionsPerMonth: 'Akses bulanan tak terbatas',
          features: [
            'Sesi Reformer, Cadillac & Atletik harian tanpa batas',
            '1 sesi privat penyesuaian biomekanik tiap bulan',
            'Akses penuh ke lounge pemulihan napas & cahaya hangat',
          ],
        },
      },
    },
    booking: {
      reservePrefix: 'Pesan',
      activatePrefix: 'Aktifkan',
      trialHeading: 'Pesan Sesi Uji Coba',
      trialSummary:
        'Skrining postur 1-on-1 berdurasi 50 menit + kalibrasi Reformer · IDR 380,000',
      atWord: 'pukul',
      monthlyLabel: 'bulanan',
      quarterlyLabel: 'triwulan',
      confirmedTitle: 'Siap Dikirim ke WhatsApp',
      confirmedPrefix: 'Terima kasih,',
      confirmedSuffix:
        'Jika WhatsApp belum terbuka otomatis, klik tombol di bawah untuk mengirim detail pemesanan ke 08123456789.',
      doneBtn: 'Selesai',
      whatsappCta: 'Buka WhatsApp Sekarang',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'cth. Nadia Hartono',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nadia@contoh.com',
      expLabel: 'Pengalaman Reformer',
      expOptions: [
        { value: 'New to Reformer', label: 'Pemula Reformer Pilates' },
        { value: 'Intermediate', label: 'Menengah (10+ sesi)' },
        { value: 'Athletic', label: 'Mahir / Praktisi Atletik' },
      ],
      cancelBtn: 'Batal',
      confirmBtn: 'Lanjut ke WhatsApp',
      closeAria: 'Tutup dialog pemesanan',
    },
    footer: {
      tagline:
        'Sanctuary reformer Pilates bernuansa pastel hangat yang berfokus pada keluwesan tulang belakang, kalibrasi pegas lembut, dan pernapasan restoratif.',
      studioCol: 'Studio',
      locationCol: 'Lokasi',
      contactCol: 'Kontak',
      hours: '06:00 – 21:00 Setiap Hari',
      copyright: '© 2026 ALINEA Movement Studio. Hak cipta dilindungi.',
      gripSocksNote: 'Kaus kaki anti-slip wajib digunakan pada setiap sesi reformer.',
      languageLabel: 'Bahasa',
    },
  },
};
