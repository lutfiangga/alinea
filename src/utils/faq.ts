import type { Language } from './i18n';

export interface FaqCopy {
  eyebrow: string;
  heading: string;
  items: { q: string; a: string }[];
}

// Answers are short and self-contained so search engines and AI assistants can quote them directly.
export const FAQ: Record<Language, FaqCopy> = {
  en: {
    eyebrow: 'Questions',
    heading: 'Reformer Pilates in Jakarta, answered',
    items: [
      {
        q: 'Where is ALINEA Pilates studio located?',
        a: 'ALINEA is at Jl. Senopati No. 48, Kebayoran Baru, South Jakarta. The studio is open daily from 06:00 to 21:00.',
      },
      {
        q: 'I have never done reformer Pilates. Where should I start?',
        a: 'Book the Intro Trial Session: a 50-minute 1-on-1 postural screening plus guided Reformer calibration for IDR 380,000. After that, Foundation-level classes are designed for beginners.',
      },
      {
        q: 'How much does a Pilates membership at ALINEA cost?',
        a: 'Cadence 4 (4 sessions/month) is IDR 1,450,000, Kinetic 12 (12 sessions/month) is IDR 3,600,000, and Studio Unlimited is IDR 5,200,000 per month. Quarterly billing saves 15%.',
      },
      {
        q: 'How many people are in each class?',
        a: 'Group classes are capped at 6 to 8 people, so every session runs 50 to 55 minutes with close instructor attention.',
      },
      {
        q: 'What class levels are offered?',
        a: 'Three levels: Foundation (best for beginners), Dynamic and Athletic. Classes run on the Reformer, Cadillac Tower, Stability Chair, Jumpboard and Ladder Barrel.',
      },
      {
        q: 'How do I book a class?',
        a: 'Choose a class or plan on this page and confirm your details. Your booking is sent to the studio on WhatsApp at 0812-3456-789.',
      },
      {
        q: 'What should I bring?',
        a: 'Grip socks are required for all reformer sessions. Wear comfortable, fitted workout clothing; linen towels are available in the recovery lounge.',
      },
    ],
  },
  id: {
    eyebrow: 'Pertanyaan',
    heading: 'Seputar Reformer Pilates di Jakarta',
    items: [
      {
        q: 'Di mana lokasi studio Pilates ALINEA?',
        a: 'ALINEA berada di Jl. Senopati No. 48, Kebayoran Baru, Jakarta Selatan. Studio buka setiap hari pukul 06:00 sampai 21:00.',
      },
      {
        q: 'Saya belum pernah mencoba reformer Pilates. Mulai dari mana?',
        a: 'Pesan Sesi Uji Coba Intro: skrining postur 1-on-1 selama 50 menit plus kalibrasi Reformer terpandu seharga IDR 380.000. Setelah itu, kelas level Foundation dirancang untuk pemula.',
      },
      {
        q: 'Berapa biaya keanggotaan Pilates di ALINEA?',
        a: 'Cadence 4 (4 sesi/bulan) IDR 1.450.000, Kinetic 12 (12 sesi/bulan) IDR 3.600.000, dan Studio Unlimited IDR 5.200.000 per bulan. Pembayaran per kuartal hemat 15%.',
      },
      {
        q: 'Berapa orang dalam satu kelas?',
        a: 'Kelas grup dibatasi 6 sampai 8 orang, dengan durasi 50 sampai 55 menit dan pendampingan instruktur yang dekat.',
      },
      {
        q: 'Level kelas apa saja yang tersedia?',
        a: 'Tiga level: Dasar (paling cocok untuk pemula), Dinamis, dan Atletik. Kelas menggunakan Reformer, Cadillac Tower, Stability Chair, Jumpboard, dan Ladder Barrel.',
      },
      {
        q: 'Bagaimana cara memesan kelas?',
        a: 'Pilih kelas atau paket di halaman ini lalu isi data Anda. Pemesanan dikirim ke studio melalui WhatsApp di 0812-3456-789.',
      },
      {
        q: 'Apa yang perlu dibawa?',
        a: 'Kaus kaki grip wajib untuk semua sesi reformer. Kenakan pakaian olahraga yang nyaman; handuk linen tersedia di lounge pemulihan.',
      },
    ],
  },
};
