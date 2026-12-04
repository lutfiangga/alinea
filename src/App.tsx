import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KineticSequenceSection } from './components/KineticSequenceSection';
import { ApparatusBentoSection } from './components/ApparatusBentoSection';
import { StudioAtmosphereStrip } from './components/StudioAtmosphereStrip';
import { ScheduleSection } from './components/ScheduleSection';
import { MembershipProofSection } from './components/MembershipProofSection';
import { Footer } from './components/Footer';
import { BookingModal, BookingTarget } from './components/BookingModal';
import {
  INITIAL_CLASSES,
  StudioClass,
  reserveClassSpot,
} from './utils/studioLogic';
import { Language, TRANSLATIONS } from './utils/i18n';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('alinea-lang') === 'id' ? 'id' : 'en';
    }
    return 'en';
  });

  const [classes, setClasses] = useState<StudioClass[]>(INITIAL_CLASSES);
  const [bookedClassIds, setBookedClassIds] = useState<string[]>([]);
  const [bookingTarget, setBookingTarget] = useState<BookingTarget | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('alinea-lang', lang);
  }, [lang]);

  const handleConfirmClass = (classId: string) => {
    setClasses((prev) => {
      const { updatedClasses } = reserveClassSpot(prev, classId);
      return updatedClasses;
    });
    setBookedClassIds((prev) => (prev.includes(classId) ? prev : [...prev, classId]));
  };

  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1EB] text-[#28211E]">
      <Navbar
        copy={t.nav}
        lang={lang}
        onChangeLang={setLang}
        onBookTrial={() => setBookingTarget({ type: 'trial' })}
      />

      <main className="flex-1">
        <HeroSection
          copy={t.hero}
          onBookTrial={() => setBookingTarget({ type: 'trial' })}
        />
        <KineticSequenceSection copy={t.kinetic} />
        <ApparatusBentoSection copy={t.apparatus} />
        <StudioAtmosphereStrip copy={t.atmosphere} />
        <ScheduleSection
          copy={t.schedule}
          classes={classes}
          bookedClassIds={bookedClassIds}
          onReserveClass={(studioClass) =>
            setBookingTarget({ type: 'class', studioClass })
          }
        />
        <MembershipProofSection
          copy={t.membership}
          onSelectPlan={(plan, cadence) =>
            setBookingTarget({ type: 'plan', plan, cadence })
          }
        />
      </main>

      <Footer copy={t.footer} navCopy={t.nav} />

      <BookingModal
        target={bookingTarget}
        lang={lang}
        copy={t.booking}
        scheduleCopy={t.schedule}
        membershipCopy={t.membership}
        onClose={() => setBookingTarget(null)}
        onConfirmClass={handleConfirmClass}
      />
    </div>
  );
}
