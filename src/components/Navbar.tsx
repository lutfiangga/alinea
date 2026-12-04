import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import { Language, TranslationContent } from '../utils/i18n';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  copy: TranslationContent['nav'];
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBookTrial: () => void;
}

export function Navbar({ copy, lang, onChangeLang, onBookTrial }: NavbarProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: copy.method, href: '#method' },
    { label: copy.apparatus, href: '#apparatus' },
    { label: copy.schedule, href: '#schedule' },
    { label: copy.membership, href: '#membership' },
  ];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#F6F1EB]/90 backdrop-blur-md border-b border-[#E2D6CA]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="font-display text-xl font-semibold tracking-wide text-[#28211E] whitespace-nowrap shrink-0"
        >
          ALINEA
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#695D56]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="hover:text-[#28211E] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#7D4E45] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-0.5 p-0.5 bg-[#EAE0D6] rounded-full"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#FBF8F4] text-[#28211E] font-medium shadow-xs'
                  : 'text-[#695D56] hover:text-[#28211E]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'id'
                  ? 'bg-[#FBF8F4] text-[#28211E] font-medium shadow-xs'
                  : 'text-[#695D56] hover:text-[#28211E]'
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={onBookTrial}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-[#7D4E45] hover:bg-[#6A4038] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.bookTrial}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#28211E] border border-[#E2D6CA] rounded-full bg-[#FBF8F4] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F6F1EB] border-t border-[#E2D6CA] px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="py-2 text-base font-medium text-[#28211E] border-b border-[#E2D6CA]/70 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookTrial();
            }}
            className="mt-1 w-full py-3 px-4 text-center text-sm font-medium text-white bg-[#7D4E45] rounded-full cursor-pointer"
          >
            {copy.bookTrial}
          </button>
        </div>
      )}

      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full bg-[#B67B6E] origin-left scale-x-0"
      />
    </header>
  );
}
