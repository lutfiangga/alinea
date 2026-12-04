import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language, TranslationContent } from '../utils/i18n';

interface NavbarProps {
  copy: TranslationContent['nav'];
  lang: Language;
  trialHref: string;
}

export function Navbar({ copy, lang, trialHref }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const closeDrawer = () => drawerRef.current?.close();

  const navLinks = [
    { label: copy.method, href: '#method' },
    { label: copy.apparatus, href: '#apparatus' },
    { label: copy.schedule, href: '#schedule' },
    { label: copy.membership, href: '#membership' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    closeDrawer();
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
            <a
              href="/"
              hrefLang="en"
              aria-current={lang === 'en' ? 'page' : undefined}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#FBF8F4] text-[#28211E] font-medium shadow-xs'
                  : 'text-[#695D56] hover:text-[#28211E]'
              }`}
            >
              EN
            </a>
            <a
              href="/id/"
              hrefLang="id"
              aria-current={lang === 'id' ? 'page' : undefined}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'id'
                  ? 'bg-[#FBF8F4] text-[#28211E] font-medium shadow-xs'
                  : 'text-[#695D56] hover:text-[#28211E]'
              }`}
            >
              ID
            </a>
          </div>

          <a
            href={trialHref}
            data-book-trial
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-[#7D4E45] hover:bg-[#6A4038] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.bookTrial}
          </a>

          <button
            type="button"
            onClick={() => {
              drawerRef.current?.showModal();
              setMobileOpen(true);
            }}
            aria-label={copy.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#28211E] border border-[#E2D6CA] rounded-full bg-[#FBF8F4] cursor-pointer"
          >
            <Menu aria-hidden="true" className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Native modal dialog: top layer, focus trap, Escape and inert page come from the platform. */}
      <dialog
        id="mobile-drawer"
        ref={drawerRef}
        aria-label={copy.openMenu}
        onClose={() => setMobileOpen(false)}
        onClick={(e) => e.target === e.currentTarget && closeDrawer()}
        className="md:hidden fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(22rem,86vw)] max-w-none p-0 bg-[#F6F1EB] text-[#28211E] border-l border-[#E2D6CA] shadow-xl translate-x-full open:translate-x-0 starting:open:translate-x-full transition-[translate,overlay,display] transition-discrete duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop:bg-[#28211E]/40 backdrop:backdrop-blur-xs"
      >
        <div className="flex h-full flex-col px-6">
          <div className="h-16 flex items-center justify-between border-b border-[#E2D6CA]">
            <span className="font-display text-xl font-semibold tracking-wide">ALINEA</span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label={copy.closeMenu}
              className="inline-flex items-center justify-center w-11 h-11 border border-[#E2D6CA] rounded-full bg-[#FBF8F4] cursor-pointer"
            >
              <X aria-hidden="true" className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col py-4">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex items-baseline gap-4 py-4 border-b border-[#E2D6CA]/70 font-display text-2xl font-semibold tracking-tight hover:text-[#7D4E45]"
              >
                <span className="font-mono text-xs font-normal text-[#695D56] tabular-nums">0{i + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto pb-8 flex flex-col gap-4">
            <a
              href={trialHref}
              data-book-trial
              onClick={closeDrawer}
              className="w-full py-3.5 px-4 text-center text-sm font-medium text-white bg-[#7D4E45] hover:bg-[#6A4038] rounded-full"
            >
              {copy.bookTrial}
            </a>
          </div>
        </div>
      </dialog>

      <div
        aria-hidden="true"
        className="scroll-progress h-[2px] w-full bg-[#B67B6E] origin-left scale-x-0"
      />
    </header>
  );
}
