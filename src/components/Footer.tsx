import type { Language, TranslationContent } from '../utils/i18n';
import { STUDIO_DISPLAY_PHONE, STUDIO_WHATSAPP_NUMBER } from '../utils/studioLogic';

interface FooterProps {
  copy: TranslationContent['footer'];
  navCopy: TranslationContent['nav'];
  lang: Language;
}

const META = 'font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-[#695D56]';
const LINK =
  'text-[#5C5049] underline decoration-[#D9C8B9] underline-offset-[3px] transition-colors duration-150 hover:text-[#28211E] hover:decoration-[#7D4E45]';
const CHIP = 'inline-flex min-w-8 items-center justify-center px-2 py-1 leading-tight transition-colors duration-150';

export function Footer({ copy, navCopy, lang }: FooterProps) {
  const navLinks = [
    { label: navCopy.method, href: '#method' },
    { label: navCopy.apparatus, href: '#apparatus' },
    { label: navCopy.schedule, href: '#schedule' },
    { label: navCopy.membership, href: '#membership' },
  ];
  const langs = [
    { code: 'en', label: 'EN', href: '/' },
    { code: 'id', label: 'ID', href: '/id/' },
  ] as const;

  return (
    <footer className="bg-[#F6F1EB] border-t border-[#E2D6CA]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid gap-12 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <a href="#top" className="group inline-flex items-center gap-3 text-[#28211E]">
            <svg viewBox="0 0 24 24" className="size-6 shrink-0 transition-colors group-hover:text-[#7D4E45]" fill="none" aria-hidden="true">
              <path d="M5 20 12 4l7 16M8 14h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
            </svg>
            <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.03em]">ALINEA</span>
          </a>

          <p className="max-w-[60ch] mt-5 text-sm leading-relaxed text-[#5C5049]">{copy.tagline}</p>
          <p className="max-w-[60ch] mt-2 text-xs text-[#695D56]">{copy.gripSocksNote}</p>

          <div className="mt-8 flex items-center gap-3">
            <span className={META}>{copy.languageLabel}</span>
            <div aria-label={copy.languageLabel} className="inline-flex items-center gap-1 font-mono text-[0.6875rem] uppercase tracking-[0.1em]">
              {langs.map((l) => (
                <a
                  key={l.code}
                  href={l.href}
                  hrefLang={l.code}
                  aria-current={lang === l.code ? 'page' : undefined}
                  className={`${CHIP} ${lang === l.code ? 'bg-[#28211E] text-white' : 'text-[#695D56] hover:text-[#7D4E45]'}`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-10 grid-cols-2 sm:grid-cols-3 lg:justify-items-end">
          <div>
            <h2 className={META}>{copy.studioCol}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={LINK}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={META}>{copy.locationCol}</h2>
            <address className="mt-4 not-italic space-y-2.5 text-sm text-[#5C5049]">
              <span className="block">Jl. Senopati No. 48</span>
              <span className="block">Kebayoran Baru, Jakarta</span>
              <span className="block font-mono tabular-nums text-xs">{copy.hours}</span>
            </address>
          </div>

          <div>
            <h2 className={META}>{copy.contactCol}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="mailto:hello@alineastudio.id" className={LINK}>hello@alineastudio.id</a>
              </li>
              <li>
                <a href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`} className={`${LINK} font-mono tabular-nums text-xs`}>
                  {STUDIO_DISPLAY_PHONE}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Sized in container units so the wordmark spans the content width with no resize script. */}
      <div className="overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 @container">
          {/* Decorative: text lives in ::before so it stays out of the accessibility tree and contrast audits. */}
          <div
            aria-hidden="true"
            className="font-display font-semibold text-center whitespace-nowrap select-none leading-[0.78] tracking-[-0.045em] py-[0.4rem] text-[#E2D3C5] text-[32.2cqi] before:content-['ALINEA']"
          />
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col gap-3 border-t border-[#E2D6CA] pt-6 pb-6 text-xs text-[#695D56] sm:flex-row sm:items-center sm:justify-between">
        <span>{copy.copyright}</span>
        <a
          href="https://kuntjonghouse.com"
          target="_blank"
          rel="noopener"
          className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-[#695D56] transition-colors hover:text-[#7D4E45]"
        >
          Powered by <span className="text-[#28211E]">Kuntjonghouse</span>
        </a>
      </div>
    </footer>
  );
}
