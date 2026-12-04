import { TranslationContent } from '../utils/i18n';
import { STUDIO_DISPLAY_PHONE } from '../utils/studioLogic';

interface FooterProps {
  copy: TranslationContent['footer'];
  navCopy: TranslationContent['nav'];
}

export function Footer({ copy, navCopy }: FooterProps) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#F6F1EB] border-t border-[#E2D6CA] py-14">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between gap-10">
        <div className="max-w-sm">
          <span className="font-display text-lg font-semibold tracking-wide text-[#28211E]">
            ALINEA
          </span>
          <p className="text-sm text-[#695D56] mt-2 leading-relaxed">{copy.tagline}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-[#28211E]">{copy.studioCol}</span>
            <button
              type="button"
              onClick={() => scrollTo('#method')}
              className="text-left text-[#695D56] hover:text-[#28211E] cursor-pointer"
            >
              {navCopy.method}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#apparatus')}
              className="text-left text-[#695D56] hover:text-[#28211E] cursor-pointer"
            >
              {navCopy.apparatus}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#schedule')}
              className="text-left text-[#695D56] hover:text-[#28211E] cursor-pointer"
            >
              {navCopy.schedule}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#membership')}
              className="text-left text-[#695D56] hover:text-[#28211E] cursor-pointer"
            >
              {navCopy.membership}
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-[#28211E]">{copy.locationCol}</span>
            <span className="text-[#695D56]">Jl. Senopati No. 48</span>
            <span className="text-[#695D56]">Kebayoran Baru, Jakarta</span>
            <span className="font-mono tabular-nums text-xs text-[#695D56]">
              {copy.hours}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-[#28211E]">{copy.contactCol}</span>
            <span className="text-[#695D56]">hello@alineastudio.id</span>
            <span className="font-mono tabular-nums text-xs text-[#695D56]">
              {STUDIO_DISPLAY_PHONE}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 mt-10 pt-6 border-t border-[#E2D6CA] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#695D56]">
        <span>{copy.copyright}</span>
        <span>{copy.gripSocksNote}</span>
      </div>
    </footer>
  );
}
