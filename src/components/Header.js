import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import LanguageSwitcher from './LanguageSwitcher';

const Header = ({ menuActive, darkTheme, toggleMenu, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, isRTL } = useLanguage();
  const { openCommandPalette } = useUI();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', idx: '01.', label: t.nav.home },
    { path: '/about', idx: '02.', label: t.nav.about },
    { path: '/skills', idx: '03.', label: t.nav.skills },
    { path: '/services', idx: '04.', label: t.nav.services },
    { path: '/portfolio', idx: '05.', label: t.nav.portfolio },
    { path: '/contact', idx: '06.', label: t.nav.contact },
  ];

  const isActivePath = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className="fixed top-4 inset-x-4 z-40 mx-auto max-w-6xl">
      <div
        className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 sm:px-5 py-2.5 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'border-black/[0.12] dark:border-white/[0.12] bg-[#ECE9E0]/95 dark:bg-[#0E1015]/92 shadow-lg shadow-black/[0.04] dark:shadow-black/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]'
            : 'border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0]/82 dark:bg-[#0E1015]/82 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]'
        }`}
      >
        {/* Brand Monogram & Live Availability */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 group whitespace-nowrap"
          >
            <span className="inline-flex items-center rounded-lg border border-[#E07A38]/40 bg-[#E07A38]/15 px-2 py-1 font-mono text-xs font-semibold text-[#E07A38] group-hover:bg-[#E07A38] group-hover:text-[#07080A] transition-colors">
              {t.nav.monogram}
            </span>
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF]">
              {t.nav.brand}
            </span>
          </Link>

          <span
            title={t.nav.availability}
            className="hidden 2xl:inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#10B981] whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
            {t.nav.availabilityShort}
          </span>
        </div>

        {/* Desktop Single-Line Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:flex shrink-0 items-center gap-0.5 xl:gap-1">
          {navItems.map((item) => {
            const active = isActivePath(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`inline-flex items-center gap-1 rounded-xl px-2 xl:px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#E07A38]/15 text-[#E07A38] border border-[#E07A38]/35'
                    : 'text-[#525663] dark:text-[#8E929F] border border-transparent hover:text-[#0E1015] dark:hover:text-[#F4F3EF] hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-75">{item.idx}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Command Trigger + Language + Theme */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open Command Palette"
            title="Command Palette (Ctrl+K)"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-white/70 dark:bg-[#14171F] px-2.5 py-1.5 font-mono text-[11px] text-[#525663] dark:text-[#8E929F] hover:border-[#E07A38]/60 hover:text-[#E07A38] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <Command className="h-3 w-3 text-[#E07A38]" />
            <span>⌘K</span>
          </button>

          <LanguageSwitcher />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            title={t.nav.toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-white/70 dark:bg-[#14171F] text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 active:scale-[0.98] transition-all"
          >
            {darkTheme ? (
              <Sun className="h-4 w-4 text-[#E07A38]" strokeWidth={1.75} />
            ) : (
              <Moon className="h-4 w-4 text-[#0E1015]" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMenu}
            aria-label={menuActive ? 'Close menu' : 'Open menu'}
            aria-expanded={menuActive}
            className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-white/70 dark:bg-[#14171F] text-[#0E1015] dark:text-[#F4F3EF] active:scale-[0.98] transition-all"
          >
            {menuActive ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuActive && (
        <div
          dir={isRTL ? 'rtl' : 'ltr'}
          className="mt-2 rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0]/95 dark:bg-[#0E1015]/95 backdrop-blur-xl p-3 shadow-xl lg:hidden animate-reveal"
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.06] px-2 pb-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
              {t.nav.availability}
            </span>
            <button
              type="button"
              onClick={() => {
                toggleMenu();
                openCommandPalette();
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-black/[0.09] dark:border-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-[#E07A38]"
            >
              <Command className="h-3 w-3" />
              <span>{t.nav.command}</span>
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const active = isActivePath(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={toggleMenu}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#E07A38]/15 text-[#E07A38] border border-[#E07A38]/30'
                      : 'text-[#0E1015] dark:text-[#F4F3EF] border border-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#E07A38]">{item.idx}</span>
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
