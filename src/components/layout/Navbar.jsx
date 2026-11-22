import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { Menu, X, Globe, ArrowRight, ArrowLeft } from 'lucide-react';
import { Logo } from '../ui/Logo';

export const Navbar = () => {
    const logo = '/assets/logo/SVG/Blue/mainLog o.svg'; // Path to the DAFFA logo
  const { lang, dir, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // Concise editorial navigation links
  const navLinks = [
    { name: lang === 'ar' ? 'الرئيسية' : 'Home', path: '/' },
    { name: lang === 'ar' ? 'التجارب' : 'Experiences', path: '/experiences' },
    { name: lang === 'ar' ? 'الوجهات' : 'Destinations', path: '/destinations' },
    { name: lang === 'ar' ? 'من نحن' : 'About', path: '/about' },
    { name: lang === 'ar' ? 'اتصل بنا' : 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? 'py-2.5 sm:py-3.5 px-3 sm:px-6'
            : 'py-5 sm:py-6 px-4 sm:px-8'
        }`}
      >
        <div
          className={`transition-all duration-500 mx-auto ${
            isScrolled
              ? 'max-w-6xl rounded-full bg-[var(--bg-page-active)]/90 backdrop-blur-xl border border-white/20 shadow-2xl px-4 sm:px-7 py-2 text-white'
              : 'max-w-7xl relative px-2 sm:px-4'
          }`}
        >
          {/* Main Layout: 3-part symmetric structure */}
          <div className="grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-center w-full">

            {/* 1. SIDE 1: Navigation Links Grouped on One Side (Desktop) / Logo on Mobile */}
            <div className="flex items-center justify-start">
              {/* Desktop Nav Links */}
              <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
                {navLinks.map((link) => {
                  const active = isActive(link.path);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`px-3 py-1.5 rounded-full text-xs xl:text-sm font-bold tracking-tight whitespace-nowrap transition-all duration-200 ${
                        active
                          ? 'bg-white/20 text-white shadow-xs'
                          : 'text-white/85 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile Brand Logo */}
              <Link
                to="/"
                className="flex lg:hidden items-center gap-2 group select-none shrink-0"
                aria-label="DAFFA Home"
              >
                <div className="p-1 rounded-xl bg-white shadow-md">
                  <Logo className="h-7 w-auto object-contain" />
                </div>
                <span className="text-base font-black text-white">
                  DAFFA <span className="text-brand-accent font-bold font-arabic">دَفّة</span>
                </span>
              </Link>
            </div>

            {/* 2. CENTER: DAFFA Logo (Perfect Center Alignment via 1fr auto 1fr Grid) */}
            <div className="hidden lg:flex items-center justify-center px-4">
              <Link
                to="/"
                className="flex items-center gap-2 group select-none shrink-0"
                aria-label="DAFFA Home"
              >
                <div className="relative flex items-center justify-center p-1 rounded-xl bg-white shadow-md group-hover:scale-105 transition-transform duration-300">
                  <Logo className="h-8 sm:h-8.5 w-auto object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg sm:text-xl font-black tracking-tight text-white leading-tight">
                    DAFFA <span className="text-brand-accent font-bold text-base sm:text-lg font-arabic">دَفّة</span>
                  </span>
                  <span className="text-[9px] tracking-widest uppercase font-mono text-slate-300/80">
                    Marine Experiences
                  </span>
                </div>
              </Link>
            </div>

            {/* 3. SIDE 2: Language Switcher & CTA */}
            <div className="flex items-center justify-end gap-2.5 sm:gap-3">
              {/* Language Switcher - Icon ONLY (no text) */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 hover:border-[var(--brand-accent)]/60 text-white hover:text-[var(--brand-accent)] transition-all duration-300 hover:scale-105 shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
                title={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
                aria-label={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
              >
                <Globe className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>

              {/* CTA Button - Scrolled state shows condensed version */}
              <Link
                to="/experiences"
                className="group relative hidden sm:inline-flex items-center gap-2 ps-5 pe-4 py-2.5 rounded-full bg-gradient-to-r from-[var(--brand-accent)] via-[var(--brand-accent-hover)] to-[var(--brand-accent-active)] text-white text-xs sm:text-sm font-black tracking-wide shadow-md shadow-[var(--brand-accent)]/20 hover:shadow-lg hover:shadow-[var(--brand-accent)]/40 border border-white/30 hover:border-white/50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
              >
                <span className="relative z-10 transition-transform duration-300">
                  {t('nav.bookNow')}
                </span>
              </Link>
            </div>

          </div>

          {/* Initial State Geometric Wave Extension Beneath Navbar */}
          {(!isScrolled || window.scrollY < 1) && (
            <div className="hidden lg:block absolute -bottom-5 inset-x-0 h-5 overflow-hidden pointer-events-none transition-opacity duration-500 opacity-90">
              
            </div>
          )}

          {/* Scrolled State: Floating Pill Shape (replaces initial rect) */}
          {isScrolled && window.scrollY > 1 && (
            <div className="absolute -bottom-5 inset-x-0 h-6 overflow-hidden pointer-events-none transition-opacity duration-500">
              <img
                src={logo}
                alt="DAFFA Logo"
                className="w-full h-full object-contain"
              />
            </div>
          )}

        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[var(--bg-page)] text-white flex flex-col justify-between p-6 sm:p-10 overflow-y-auto animate-in fade-in duration-300 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          {/* Ambient Lighting Glows */}
          <div className="absolute top-0 end-0 w-80 h-80 bg-[var(--brand-secondary)]/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 start-0 w-80 h-80 bg-[var(--brand-accent)]/20 rounded-full blur-3xl pointer-events-none" />

          {/* Top Brand Info */}
          <div className="relative z-10 flex items-center justify-between pb-6 border-b border-white/10 pt-16">
            <div className="flex items-center gap-3">
              <div className="p-1 rounded-xl bg-white shadow-md">
                <Logo className="h-9 w-auto object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-white">
                  DAFFA <span className="text-brand-accent font-bold font-arabic">دَفّة</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
                  {lang === 'ar' ? 'تجارب بحرية ونيلية موثقة' : 'Verified Marine Voyages'}
                </span>
              </div>
            </div>
          </div>

          {/* Central Editorial Navigation Links (Oversized Typography) */}
          <nav className="relative z-10 py-10 space-y-5">
            {navLinks.map((link, idx) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between group py-2 border-b border-white/5 transition-all ${
                    active ? 'text-[var(--brand-accent)]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-slate-400 font-bold">
                      0{idx + 1}
                    </span>
                    <span className="text-2xl sm:text-3xl font-black tracking-tight group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform">
                      {link.name}
                    </span>
                  </div>
                  <ArrowIcon className="w-5 h-5 text-slate-400 group-hover:text-[var(--brand-accent)] transition-colors" />
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions & Support */}
          <div className="relative z-10 pt-6 border-t border-white/10 space-y-4">
            <Link
              to="/experiences"
              onClick={() => setIsMobileMenuOpen(false)}
              className="group w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gradient-to-r from-[var(--brand-accent)] via-[var(--brand-accent-hover)] to-[var(--brand-accent-active)] text-white text-base font-black shadow-xl border border-white/30"
            >
              <span>{t('nav.bookNow')}</span>
              <ArrowIcon className="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 font-mono">
              <span>support@daffa.pro</span>
              <span className="dir-ltr">+20 102 345 6789</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};