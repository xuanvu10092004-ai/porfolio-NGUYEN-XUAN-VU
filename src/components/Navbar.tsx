import React, { useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, UI_COPY, type Language } from '../data/portfolioData';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeSection: string;
  isScrolled: boolean;
  scrollProgress: number;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  activeSection,
  isScrolled,
  scrollProgress,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  theme,
  onToggleTheme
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

  const themeLabel = theme === 'light'
    ? (lang === 'vi' ? 'Chuyển sang chế độ tối' : 'Switch to dark mode')
    : (lang === 'vi' ? 'Chuyển sang chế độ sáng' : 'Switch to light mode');
  const themeToggle = (mobile = false) => (
    <button
      type="button"
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label={themeLabel}
      title={themeLabel}
      onClick={onToggleTheme}
      className={`inline-flex h-9 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1 text-[var(--text-muted)] transition-all duration-300 hover:border-[var(--border-hover)] ${
        mobile ? 'px-2.5' : 'w-[74px] justify-between'
      }`}
    >
      <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
        theme === 'light' ? 'bg-[var(--accent-primary)] text-white shadow-sm' : ''
      }`}>
        <Sun className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
        theme === 'dark' ? 'bg-[var(--accent-primary)] text-white shadow-sm' : ''
      }`}>
        <Moon className="h-4 w-4" aria-hidden="true" />
      </span>
      {mobile && <span className="ml-1 text-xs font-semibold text-[var(--text-secondary)]">{themeLabel}</span>}
    </button>
  );

  return (
    <>
      <div className="pointer-events-none fixed left-0 top-0 z-[1100] h-[3px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-brand-600 to-brand-400 will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header className="fixed left-1/2 top-3 z-[1000] w-[calc(100%-1.5rem)] max-w-[1180px] -translate-x-1/2">
        <div className={`flex h-[62px] items-center justify-between gap-3 rounded-full border px-3 shadow-[var(--surface-shadow)] backdrop-blur-xl transition-all duration-300 sm:px-5 ${
          isScrolled
            ? 'border-[var(--border-subtle)] bg-[var(--navbar-surface)]'
            : 'border-[var(--border-subtle)] bg-[var(--navbar-surface)]'
        }`}>
          <a
            href="#hero"
            className="shrink-0 font-mono text-lg font-bold tracking-tight text-[var(--text-primary)]"
            aria-label="VUXN.AI"
          >
            VUXN<span className="text-brand-600">.AI</span>
            <span className="ml-1 inline-flex items-center gap-0.5 align-middle" aria-hidden="true">
              <i className="h-1 w-1 rounded-full bg-brand-500" />
              <i className="h-1 w-1 rounded-full bg-[var(--accent-secondary)]" />
            </span>
          </a>

          <nav aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'} className="hidden shrink-0 min-[1120px]:block">
            <ul className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`group relative whitespace-nowrap rounded-full px-2 py-2 text-xs transition-colors ${
                        isActive
                          ? 'font-semibold text-brand-700 dark:text-brand-300'
                          : 'font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label[lang]}
                      {isActive && (
                        <span className="absolute inset-x-3 -bottom-0.5 flex flex-col items-center" aria-hidden="true">
                          <span className="h-px w-full bg-brand-500" />
                          <span className="-mt-px h-1 w-1 rounded-full bg-brand-500" />
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Select language'}
              className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('vi')}
                aria-pressed={lang === 'vi'}
                className={`rounded-full px-2 py-1.5 text-[10px] font-bold tracking-wide transition-all sm:px-2.5 sm:text-xs ${
                  lang === 'vi' ? 'bg-brand-600 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                VIE
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-full px-2 py-1.5 text-[10px] font-bold tracking-wide transition-all sm:px-2.5 sm:text-xs ${
                  lang === 'en' ? 'bg-brand-600 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                ENG
              </button>
            </div>

            {themeToggle()}

            <a
              href="#contact"
              className="hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(67,56,202,0.45)] transition-all hover:-translate-y-0.5 hover:from-brand-700 hover:to-brand-700 lg:inline-flex"
            >
              {UI_COPY.nav.cta[lang]}
            </a>

            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label={mobileMenuOpen ? UI_COPY.nav.closeMenu[lang] : UI_COPY.nav.openMenu[lang]}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:text-brand-600 min-[1120px]:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <div
        onClick={onCloseMobileMenu}
        aria-hidden="true"
        className={`fixed inset-x-0 bottom-0 top-[84px] z-[980] bg-slate-950/45 backdrop-blur-sm transition-opacity duration-300 min-[1120px]:hidden ${
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        aria-label={lang === 'vi' ? 'Menu di động' : 'Mobile menu'}
        aria-hidden={!mobileMenuOpen}
        className={`fixed right-3 top-[84px] z-[990] flex h-[calc(100dvh-96px)] w-[min(340px,calc(100vw-1.5rem))] flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] p-5 shadow-2xl backdrop-blur-xl transition-transform duration-300 min-[1120px]:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-[120%]'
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
                  className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-brand-500/10 text-brand-700 dark:text-brand-300'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label[lang]}</span>
                  <span className="font-mono text-xs opacity-60">{item.code}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-5">
          <span className="text-xs text-[var(--text-muted)]">{UI_COPY.nav.mobileNote[lang]}</span>
          <div className="flex items-center justify-between">
            <div
              role="group"
              aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Select language'}
              className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5"
            >
              {(['vi', 'en'] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => onChangeLang(value)}
                  aria-pressed={lang === value}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold tracking-wide transition-all ${
                    lang === value ? 'bg-brand-600 text-white shadow-sm' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {value === 'vi' ? 'VIE' : 'ENG'}
                </button>
              ))}
            </div>
            {themeToggle(true)}
          </div>
          <a
            href="#contact"
            onClick={onCloseMobileMenu}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(67,56,202,0.45)] transition-colors hover:from-brand-700 hover:to-brand-700"
          >
            {UI_COPY.nav.mobileCta[lang]}
          </a>
        </div>
      </aside>
    </>
  );
};
