import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { Globe, ArrowRight, ArrowLeft } from 'lucide-react';
import mainLogoBlue from '../../assets/logo/SVG/Blue/mainLogo.svg';
import mainLogoWhite from '../../assets/logo/SVG/White/mainLogo_white.svg';

export const Navbar = () => {
  const { lang, dir, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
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

  // Navigation Links leading to separate actual pages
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
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-700 ease-out ${
          isScrolled
            ? 'py-3 sm:py-4 px-4 sm:px-8'
            : 'py-0 px-0'
        }`}
      >
        <nav
          className={`relative flex items-center justify-between w-full transition-all duration-700 ease-out ${
            isScrolled
              ? 'max-w-6xl xl:max-w-7xl h-[78px] sm:h-[84px] rounded-full px-6 sm:px-10 backdrop-blur-2xl bg-white/95 text-[#0B192C] shadow-[0_16px_50px_rgba(7,24,44,0.18)] border border-white/60'
              : 'max-w-full h-[84px] sm:h-[92px] px-6 lg:px-14 bg-[#102D55]/85 backdrop-blur-md text-white border-b border-white/10'
          }`}
        >
          {/* SIDE 1: Navigation Links to Actual Separate Pages (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-start">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-extrabold tracking-wide transition-all duration-300 relative py-1 ${
                    isScrolled
                      ? active
                        ? 'text-[#005a9c] border-b-2 border-[#005a9c]'
                        : 'text-[#0B192C]/80 hover:text-[#005a9c]'
                      : active
                      ? 'text-[#F1FF39] border-b-2 border-[#F1FF39]'
                      : 'text-white/85 hover:text-[#F1FF39]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* CENTER: DAFFA Logo ONLY (Clean, clear, prominent, uncompromised by pill) */}
          <div className="relative flex items-center justify-center shrink-0 mx-4">
            <Link
              to="/"
              onClick={() => {
                if (location.pathname === '/') {
                  if (window.__lenis) {
                    window.__lenis.scrollTo(0, { duration: 1.2 });
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }
              }}
              className="relative z-10 flex items-center justify-center group"
              aria-label="DAFFA Home"
            >
              <div
                className={`transition-all duration-500 flex items-center justify-center ${
                  isScrolled
                    ? 'p-1 hover:scale-105'
                    : 'p-1.5 hover:scale-105'
                }`}
              >
                <img
                  src={isScrolled ? mainLogoBlue : mainLogoWhite}
                  alt="DAFFA"
                  className={`w-auto object-contain transition-all duration-500 ${
                    isScrolled
                      ? 'h-13 sm:h-15 drop-shadow-[0_2px_8px_rgba(0,90,156,0.2)]'
                      : 'h-14 sm:h-16 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]'
                  }`}
                />
              </div>
            </Link>

            {/* Emanating downward wave bulge under the logo when unscrolled */}
            <svg
              viewBox="0 0 260 32"
              className={`hidden lg:block absolute left-1/2 -translate-x-1/2 top-full w-[260px] h-[32px] transition-all duration-500 pointer-events-none fill-[#102D55]/85 ${
                isScrolled ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
              }`}
            >
              <path d="M0 0C45 0 60 30 130 30S215 0 260 0Z" />
            </svg>
          </div>

          {/* SIDE 2: Language Switcher Icon + Elegant Luxury CTA Button with Smooth Hover Arrow Reveal */}
          <div className="hidden lg:flex items-center justify-end flex-1 gap-4">
            {/* Language Switcher - Icon ONLY */}
            <button
              type="button"
              onClick={toggleLanguage}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-sm cursor-pointer ${
                isScrolled
                  ? 'bg-[#005a9c]/10 text-[#005a9c] hover:bg-[#005a9c] hover:text-white border border-[#005a9c]/20'
                  : 'bg-white/10 text-white hover:bg-[#F1FF39] hover:text-[#0B192C] border border-white/20'
              }`}
              title={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
              aria-label={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              <Globe className="w-4.5 h-4.5 transition-transform duration-500 hover:rotate-45" />
            </button>

            {/* Luxury Rounded CTA Button with Calm Side Arrow Reveal on Hover */}
            <Link
              to="/booking"
              className={`group relative inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-black tracking-wide shadow-md hover:shadow-xl transition-all duration-400 ease-out cursor-pointer hover:scale-[1.03] active:scale-[0.98] select-none shrink-0 overflow-hidden border ${
                isScrolled
                  ? 'bg-[#102D55] text-white hover:bg-[#005a9c] border-[#102D55]/30'
                  : 'bg-[#F1FF39] text-[#0B192C] hover:bg-[#e4f224] border-[#F1FF39]/60'
              }`}
            >
              <span className="relative z-10 transition-transform duration-300">
                {lang === 'ar' ? 'احجز الآن' : 'Book Now'}
              </span>

              {/* Calm, graceful side arrow that smoothly emerges on hover */}
              <span className="relative z-10 inline-flex items-center justify-center w-0 opacity-0 -translate-x-2 rtl:translate-x-2 group-hover:w-4.5 group-hover:opacity-100 group-hover:translate-x-0 rtl:group-hover:translate-x-0 transition-all duration-300 ease-out overflow-hidden">
                <ArrowIcon className="w-4 h-4 stroke-[2.5]" />
              </span>
            </Link>
          </div>

          {/* MOBILE CONTROLS: Language Icon + CTA + Animated Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#005a9c]/10 text-[#005a9c] border border-[#005a9c]/20'
                  : 'bg-white/10 text-white border border-white/20'
              }`}
              aria-label="Language switch"
            >
              <Globe className="w-4 h-4" />
            </button>

            {/* Mobile Compact CTA */}
            <Link
              to="/booking"
              className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-transform active:scale-95 ${
                isScrolled
                  ? 'bg-[#102D55] text-white'
                  : 'bg-[#F1FF39] text-[#0B192C]'
              }`}
            >
              {lang === 'ar' ? 'حجز' : 'Book'}
            </Link>

            {/* Hamburger to X Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1.5 focus:outline-none z-50 cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={`block h-0.5 w-6 rounded-full transition-all duration-500 ease-in-out ${
                  isMobileMenuOpen
                    ? 'rotate-45 translate-y-2 bg-white'
                    : isScrolled
                    ? 'bg-[#0B192C]'
                    : 'bg-white'
                }`}
              />
              <span
                className={`block h-0.5 w-6 rounded-full transition-all duration-300 ease-in-out ${
                  isMobileMenuOpen
                    ? 'opacity-0 translate-x-2'
                    : isScrolled
                    ? 'bg-[#0B192C]'
                    : 'bg-white'
                }`}
              />
              <span
                className={`block h-0.5 w-6 rounded-full transition-all duration-500 ease-in-out ${
                  isMobileMenuOpen
                    ? '-rotate-45 -translate-y-2 bg-white'
                    : isScrolled
                    ? 'bg-[#0B192C]'
                    : 'bg-white'
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* FULL-PAGE MOBILE OVERLAY MENU WITH STAGGERED ENTRANCE */}
      <div
        className={`fixed inset-0 z-40 bg-[#102D55] text-white flex flex-col justify-between px-8 py-20 transition-all duration-700 ease-in-out lg:hidden ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{
          clipPath: isMobileMenuOpen
            ? 'circle(150% at calc(100% - 40px) 40px)'
            : 'circle(0% at calc(100% - 40px) 40px)',
          transition: 'clip-path 0.75s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.4s ease',
        }}
      >
        {/* Background decorative watermark */}
        <div className="absolute right-0 bottom-0 text-[35vw] font-black opacity-[0.03] select-none pointer-events-none leading-none">
          DAFFA
        </div>

        {/* Top Branding in Overlay */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <img src={mainLogoWhite} alt="DAFFA" className="h-12 w-auto" />
          <span className="text-xs uppercase tracking-widest text-[#A6CDE8] font-bold">
            {lang === 'ar' ? 'تجارب بحرية فاخرة' : 'Marine Experiences'}
          </span>
        </div>

        {/* Nav Links List leading to actual pages */}
        <div className="flex flex-col gap-6 my-auto">
          {navLinks.map((link, idx) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                transitionDelay: `${isMobileMenuOpen ? 150 + idx * 70 : 0}ms`,
              }}
              className={`text-3xl sm:text-4xl font-extrabold tracking-wide transition-all duration-500 hover:text-[#F1FF39] hover:translate-x-2 rtl:hover:-translate-x-2 ${
                isMobileMenuOpen
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-8 opacity-0'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/booking"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-3xl sm:text-4xl font-extrabold tracking-wide text-[#F1FF39] transition-all duration-500 hover:translate-x-2 rtl:hover:-translate-x-2"
          >
            {lang === 'ar' ? 'حجز رحلة' : 'Booking'}
          </Link>
        </div>

        {/* Bottom Actions in Overlay */}
        <div className="border-t border-white/10 pt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-2.5 text-sm font-bold text-[#A6CDE8] hover:text-[#F1FF39] transition-colors"
          >
            <Globe className="w-5 h-5" />
            <span>{lang === 'ar' ? 'English Language' : 'اللغة العربية'}</span>
          </button>

          <Link
            to="/booking"
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-6 py-3 rounded-full bg-[#F1FF39] text-[#0B192C] font-extrabold text-sm shadow-lg hover:scale-105 transition-transform"
          >
            {lang === 'ar' ? 'احجز الآن' : 'Book now'}
          </Link>
        </div>
      </div>
    </>
  );
};
