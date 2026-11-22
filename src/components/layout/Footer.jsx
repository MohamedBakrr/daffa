import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Compass, 
  ShieldCheck, 
  MessageCircle, 
  Anchor
} from 'lucide-react';

export const Footer = () => {
  const { t, lang } = useLanguage();

  const quickLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/experiences', label: t('nav.experiences') },
    { to: '/destinations', label: t('nav.destinations') },
    { to: '/about', label: t('nav.about') },
    { to: '/faqs', label: t('nav.faqs') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const serviceLinks = [
    { to: '/experiences?category=private-boats', label: t('services.privateBoats') },
    { to: '/experiences?category=sharing-trips', label: t('services.sharingTrips') },
    { to: '/experiences?category=travel-boats', label: t('services.travelBoats') },
    { to: '/experiences?category=water-sports', label: t('services.waterSports') },
    { to: '/experiences?category=special-occasions', label: t('services.specialOccasions') },
    { to: '/experiences?category=fishing-boats', label: t('services.fishingBoats') },
  ];

  return (
    <footer className="bg-[#07182c] text-white pt-20 sm:pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      
      {/* Subtle Ocean Ambient Light Overlays */}
      <div className="absolute top-0 end-1/4 w-[500px] h-[500px] bg-[#093b77]/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 start-1/4 w-[400px] h-[400px] bg-brand-orange/[0.08] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ======================================================== */}
        {/* EDITORIAL FOOTER GRID                                    */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/10">
          
          {/* 1. BRAND COLUMN (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Logo & Brand Identity */}
            <Link 
              to="/" 
              className="inline-flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-xl"
              aria-label="DAFFA Home"
            >
              <div className="p-1.5 rounded-xl bg-white shadow-md group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/logo.png"
                  alt="DAFFA Logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <span className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                DAFFA 
                <span className="text-brand-orange font-bold text-xl font-arabic">دَفّة</span>
              </span>
            </Link>

            {/* Tagline */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-sm font-normal">
              {t('footer.tagline')}
            </p>

            {/* Platform Trust Stamp */}
            <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {lang === 'ar' ? 'المنصة الأولى المعتمدة للمراكب في مصر' : 'Egypt’s Premier Verified Marine Platform'}
              </span>
            </div>

            {/* Social Media Links with Recognizable Icons */}
            <div className="pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3">
                {lang === 'ar' ? 'تابع رحلاتنا' : 'Connect With Us'}
              </span>

              <div className="flex items-center gap-3">
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-2xl bg-white/[0.06] hover:bg-brand-orange text-slate-300 hover:text-white border border-white/10 hover:border-brand-orange flex items-center justify-center transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-2xl bg-white/[0.06] hover:bg-[#106bd8] text-slate-300 hover:text-white border border-white/10 hover:border-[#106bd8] flex items-center justify-center transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#106bd8]"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.667 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z"/>
                  </svg>
                </a>

                {/* WhatsApp Direct */}
                <a
                  href="https://wa.me/201023456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-2xl bg-white/[0.06] hover:bg-emerald-600 text-slate-300 hover:text-white border border-white/10 hover:border-emerald-600 flex items-center justify-center transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label="WhatsApp Concierge"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* 2. QUICK LINKS COLUMN (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-black text-white tracking-wide flex items-center gap-2 pb-2 border-b border-white/10">
              <Compass className="w-4 h-4 text-brand-orange" />
              <span>{t('footer.quickLinks')}</span>
            </h3>

            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.to} 
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white hover:text-brand-orange group transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md px-1 py-0.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange/40 group-hover:bg-brand-orange transition-colors" />
                    <span className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. OUR SERVICES COLUMN (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base font-black text-white tracking-wide flex items-center gap-2 pb-2 border-b border-white/10">
              <Anchor className="w-4 h-4 text-amber-300" />
              <span>{t('footer.ourServices')}</span>
            </h3>

            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.to} 
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white group transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-md px-1 py-0.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400/40 group-hover:bg-amber-300 transition-colors" />
                    <span className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. CONTACT DETAILS COLUMN (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-base font-black text-white tracking-wide flex items-center gap-2 pb-2 border-b border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t('footer.contactUs')}</span>
            </h3>

            <div className="space-y-3.5 text-sm text-slate-300">
              {/* Location */}
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-1" />
                <span className="leading-snug text-xs sm:text-sm">
                  {t('contact.locationValue')}
                </span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href="tel:+201023456789" 
                  className="font-mono text-sm hover:text-white transition-colors dir-ltr focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md"
                >
                  +20 102 345 6789
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a 
                  href="mailto:support@daffa.pro" 
                  className="text-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
                >
                  support@daffa.pro
                </a>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3 pt-1">
                <Clock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-400 leading-snug">
                  {t('contact.workingHoursValue')}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* ======================================================== */}
        {/* OVERSIZED DAFFA TYPOGRAPHY WATERMARK                      */}
        {/* ======================================================== */}
        <div className="pt-10 pb-6 text-center select-none pointer-events-none overflow-hidden">
          <span className="text-[17vw] font-black uppercase tracking-tighter leading-none text-white/[0.04] block whitespace-nowrap">
            {lang === 'ar' ? 'دَفّـــــــة' : 'DAFFA'}
          </span>
        </div>

        {/* ======================================================== */}
        {/* BOTTOM METADATA BAR                                      */}
        {/* ======================================================== */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          {/* Copyright Notice */}
          <p className="order-2 md:order-1 text-center md:text-start font-normal">
            {t('footer.copyright')}
          </p>

          {/* Regional Presence & Live Status */}
          <div className="order-1 md:order-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-medium">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{lang === 'ar' ? 'حجوزات نشطة 24/7' : 'Bookings Live 24/7'}</span>
            </span>

            <span className="hidden sm:inline text-slate-500">•</span>

            <span className="text-slate-400 text-[11px] sm:text-xs">
              {lang === 'ar' 
                ? 'أسوان • الأقصر • الغردقة • شرم الشيخ • دهب • نيل القاهرة' 
                : 'Aswan • Luxor • Hurghada • Sharm • Dahab • Cairo Nile'}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
