import React, { useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, UI_COPY, type Language } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeSection: string;
  isScrolled: boolean;
  scrollProgress: number;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  activeSection,
  isScrolled,
  scrollProgress,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu
}) => {
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="pointer-events-none fixed left-0 top-0 z-[1100] h-[3px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-brand-600 to-brand-400 will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Header */}
      <header
        className={`fixed left-0 top-0 z-[1000] h-[72px] w-full backdrop-blur-md transition-all duration-300 ${
          isScrolled
            ? 'border-b border-brand-500/20 bg-[#0A1412]/92 shadow-sm'
            : 'border-b border-transparent bg-[#0A1412]/75'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#hero"
            className="shrink-0 font-mono text-lg font-bold tracking-tight text-[#F1F5F2]"
            aria-label="VUXN.AI"
          >
            VUXN<span className="text-brand-400">.AI</span>
          </a>

          <nav aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'} className="hidden md:block">
            <ul className="flex items-center gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`rounded-lg px-3.5 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-brand-500/15 font-semibold text-brand-400'
                          : 'font-medium text-[#A3B8B1] hover:bg-[#122420] hover:text-[#F1F5F2]'
                      }`}
                    >
                      {item.label[lang]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Language Switcher: VIE | ENG */}
            <div
              role="group"
              aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Select language'}
              className="inline-flex items-center rounded-lg border border-brand-500/25 bg-[#122420] p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('vi')}
                aria-pressed={lang === 'vi'}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold tracking-wide transition-all ${
                  lang === 'vi'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-[#A3B8B1] hover:text-[#F1F5F2]'
                }`}
              >
                VIE
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold tracking-wide transition-all ${
                  lang === 'en'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-[#A3B8B1] hover:text-[#F1F5F2]'
                }`}
              >
                ENG
              </button>
            </div>

            <a
              href="#contact"
              className="hidden rounded-lg border border-brand-500/30 bg-brand-500/15 px-3.5 py-2 text-xs font-semibold text-brand-300 transition-colors hover:border-brand-400/50 hover:bg-brand-500/25 hover:text-white lg:inline-flex"
            >
              {UI_COPY.nav.cta[lang]}
            </a>

            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label={mobileMenuOpen ? UI_COPY.nav.closeMenu[lang] : UI_COPY.nav.openMenu[lang]}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-500/20 bg-[#122420] text-[#F1F5F2] transition-colors hover:border-brand-400/50 hover:text-brand-400 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        onClick={onCloseMobileMenu}
        aria-hidden="true"
        className={`fixed inset-x-0 bottom-0 top-[72px] z-[980] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile Drawer */}
      <aside
        aria-label={lang === 'vi' ? 'Menu di động' : 'Mobile menu'}
        aria-hidden={!mobileMenuOpen}
        className={`fixed right-0 top-[72px] z-[990] flex h-[calc(100dvh-72px)] w-[min(310px,85vw)] flex-col justify-between border-l border-brand-500/20 bg-[#122420] p-6 shadow-2xl transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <ul className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={onCloseMobileMenu}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-brand-500/15 text-brand-400'
                      : 'text-[#A3B8B1] hover:bg-[#10201D] hover:text-[#F1F5F2]'
                  }`}
                >
                  <span>{item.label[lang]}</span>
                  <span className="font-mono text-xs opacity-60">{item.code}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-3 border-t border-brand-500/20 pt-5">
          <span className="text-xs text-[#A3B8B1]">{UI_COPY.nav.mobileNote[lang]}</span>
          <a
            href="#contact"
            onClick={onCloseMobileMenu}
            className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
          >
            {UI_COPY.nav.mobileCta[lang]}
          </a>
        </div>
      </aside>
    </>
  );
};
