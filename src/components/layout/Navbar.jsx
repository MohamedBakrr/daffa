import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { Menu, X, ArrowRight, ArrowLeft } from 'lucide-react';
import blueLogo from '../../assets/logo/SVG/Blue/mainLogo.svg';
import whiteLogo from '../../assets/logo/SVG/White/mainLogo_white.svg';

export const Navbar = () => {
  const { lang, dir } = useLanguage();
  const location = useLocation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 90);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (window.__lenis) {
      open ? window.__lenis.stop() : window.__lenis.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && open) toggleMenu();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const links = [
    { name: lang === 'ar' ? 'الخدمات' : 'Services', path: '/experiences' },
    { name: lang === 'ar' ? 'من نحن' : 'About', path: '/about' },
    { name: lang === 'ar' ? 'الأسطول' : 'Fleet', path: '/experiences' },
    { name: lang === 'ar' ? 'الأنشطة' : 'Activities', path: '/destinations' },
    { name: lang === 'ar' ? 'الوجهات' : 'Destinations', path: '/destinations' },
    { name: lang === 'ar' ? 'الأسئلة' : 'FAQs', path: '/faqs' },
  ];

  const toggleMenu = () => {
    if (open) {
      setClosing(true);
      setOpen(false);
      window.setTimeout(() => setClosing(false), 900);
    } else {
      setOpen(true);
    }
  };

  const linkClass = 'text-sm font-semibold hover:opacity-60 transition-opacity';

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 flex justify-center transition-all duration-700"
        style={{ padding: solid ? '12px 12px 0' : '0' }}
      >
        <nav
          className="relative flex h-[68px] w-full items-center justify-between px-5 transition-all duration-700 lg:px-8"
          style={{
            maxWidth: solid ? 980 : 2000,
            borderRadius: solid ? 999 : 0,
            background: solid && !open ? '#FFFFFF' : '#0A192F',
            color: solid && !open ? '#0A192F' : '#FFFFFF',
            boxShadow: solid ? '0 10px 30px rgba(16,45,85,.35)' : 'none',
          }}
        >
          <div className="hidden gap-6 lg:flex">
            {links.slice(0, 3).map((link, index) => (
              <Link key={`${link.path}-${index}`} id={link.path.slice(1)} to={link.path} className={linkClass}>
                {link.name}
              </Link>
            ))}
          </div>

          <Link
            id="top"
            to="/"
            onClick={() => setOpen(false)}
            className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center"
            aria-label="DAFFA Home"
          >
            <img
              src={solid && !open ? blueLogo : whiteLogo}
              alt="DAFFA"
              className="h-[58px] w-auto object-contain"
            />
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {links.slice(3).map((link, index) => (
              <Link key={`${link.path}-${index}`} id={link.path.slice(1)} to={link.path} className={linkClass}>
                {link.name}
              </Link>
            ))}
            <Link
              id="cta"
              to="/experiences"
              className={`rounded-full px-5 py-2 text-sm font-extrabold transition-colors duration-700 ${
                solid
                  ? 'bg-[#0A192F] text-white'
                  : 'bg-[#F1FF39] text-[#0A192F]'
              }`}
            >
              {lang === 'ar' ? 'احجز الآن' : 'Book now'}
            </Link>
          </div>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={toggleMenu}
            className="relative grid h-10 w-10 place-items-center lg:hidden"
          >
            <span
              className="absolute transition-all duration-500"
              style={{
                opacity: open ? 0 : 1,
                transform: open ? 'rotate(90deg) scale(.5)' : 'none',
              }}
            >
              <Menu size={26} />
            </span>
            <span
              className="absolute transition-all duration-500"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? 'none' : 'rotate(-90deg) scale(.5)',
              }}
            >
              <X size={26} />
            </span>
          </button>
        </nav>
      </header>

      <div
        className="mn fixed inset-0 z-40 flex flex-col justify-center bg-[#0A192F] px-8 lg:hidden"
        data-o={open ? 1 : 0}
        data-c={closing ? 1 : 0}
        style={{
          clipPath: open
            ? 'circle(160% at calc(100% - 40px) 36px)'
            : 'circle(0 at calc(100% - 40px) 36px)',
          transition: 'clip-path .9s cubic-bezier(.7,0,.2,1)',
          visibility: open || closing ? 'visible' : 'hidden',
        }}
      >
        {links.map((link, index) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={toggleMenu}
            className="flex border-b border-white/15 py-2 text-5xl font-bold uppercase leading-[.95]"
            style={{
              transform: open ? 'none' : 'translateY(40px)',
              opacity: open ? 1 : 0,
              transition: '.6s',
              transitionDelay: open ? `${.25 + index * .07}s` : '0s',
            }}
          >
            {link.name}
          </Link>
        ))}
        <Link
          to="/experiences"
          onClick={toggleMenu}
          className="mt-8 self-start rounded-full bg-[#F1FF39] px-7 py-3 font-extrabold text-[#0A192F]"
        >
          {lang === 'ar' ? 'احجز الآن' : 'Book now'}
        </Link>
      </div>
    </>
  );
};
