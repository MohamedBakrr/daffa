import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { servicesData } from '../../data/mock/services';
import {
  Ship,
  Users,
  Compass,
  Waves,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Anchor
} from 'lucide-react';

export const ServicesOverview = () => {
  const { t, lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  // Active accordion card state (defaults to first service: private-boats)
  const [activeServiceId, setActiveServiceId] = useState(servicesData[0]?.id || 'private-boats');

  // Mapping icons to service IDs
  const getServiceIcon = (id) => {
    switch (id) {
      case 'private-boats':
        return Ship;
      case 'sharing-trips':
        return Users;
      case 'travel-boats':
        return Compass;
      case 'water-sports':
        return Waves;
      case 'special-occasions':
        return Sparkles;
      default:
        return Anchor;
    }
  };

  return (
    <section id="services" className="min-h-screen min-h-[100svh] flex flex-col justify-center py-20 lg:py-28 bg-[var(--bg-page)] border-b border-slate-200/60 relative overflow-hidden">

      {/* Background Architectural Ambient Light */}
      <div className="absolute top-1/4 start-0 w-96 h-96 bg-[var(--brand-secondary)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 end-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        {/* Section Header with Asymmetric Editorial Indexing */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <SectionHeading
            eyebrow={t('services.eyebrow')}
            title={t('services.title')}
            description={t('services.description')}
            align="start"
            className="mb-0 max-w-2xl"
          />

          <div className="hidden md:flex items-center gap-2 text-xs font-mono font-bold text-slate-500 border border-slate-200 bg-white px-4 py-2 rounded-full shadow-2xs">
            <span className="text-[var(--brand-secondary)] font-black">05</span>
            <span>{lang === 'ar' ? 'فئات بحرية متكاملة' : 'Signature Offerings'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
          </div>
        </div>

        {/* ======================================================== */}
        {/* INTERACTIVE HORIZONTAL ACCORDION SLIDER                  */}
        {/* ======================================================== */}
        <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[540px] items-stretch">
          {servicesData.map((service, index) => {
            const isActive = activeServiceId === service.id;
            const Icon = getServiceIcon(service.id);

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveServiceId(service.id)}
                onClick={() => setActiveServiceId(service.id)}
                className={`relative rounded-3xl overflow-hidden transition-all duration-500 ease-out cursor-pointer group border border-slate-200/80 shadow-md hover:shadow-xl ${
                  isActive
                    ? 'lg:flex-[3.5] min-h-[460px] lg:min-h-0'
                    : 'lg:flex-1 min-h-[140px] lg:min-h-0'
                }`}
                onMouseLeave={() => {
                  // When mouse leaves non-active card, ensure text stays suppressed
                  // Text will only be revealed when card becomes active
                }}
              >
                {/* Background Photography */}
                <img
                  src={service.image}
                  alt={service.name[lang]}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Layered Gradient Overlays */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[var(--bg-page)] via-[var(--bg-page)]/65 to-black/30 transition-opacity duration-500 ${
                    isActive ? 'opacity-90' : 'opacity-80 group-hover:opacity-70'
                  }`}
                />

                {/* Number Index Stamp */}
                <div className="absolute top-4 start-4 sm:top-6 sm:start-6 z-10 flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-white/90 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/15">
                    0{index + 1}
                  </span>
                  {isActive && (
                    <span className="text-xs font-bold text-brand-accent uppercase tracking-wider hidden sm:inline-block">
                      {service.tag[lang]}
                    </span>
                  )}
                </div>

                {/* Inactive State Vertical / Compact Label (Visible when NOT active on desktop) */}
                {!isActive && (
                  <div className="hidden lg:flex absolute inset-0 z-10 flex-col justify-end p-6 text-white pointer-events-none">
                    <div className="flex flex-col items-center gap-4 text-center">
                      <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-brand-accent">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-extrabold text-base text-white tracking-wide [writing-mode:vertical-rl] rotate-180 line-clamp-1 py-2">
                        {service.name[lang]}
                      </h3>
                    </div>
                  </div>
                )}

                {/* Mobile Inactive State Preview */}
                {!isActive && (
                  <div className="lg:hidden absolute inset-0 z-10 flex items-center justify-between p-6 text-white pointer-events-none">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-brand-accent">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-black text-lg text-white">
                        {service.name[lang]}
                      </h3>
                    </div>
                    <span className="text-xs text-amber-300 font-bold">
                      {t('fleet.startingFrom')} {service.startingPrice.toLocaleString()} {t('common.currency')}
                    </span>
                  </div>
                )}

                {/* Active State Rich Content Narrative (Delayed Text Reveal Timeline) */}
                {isActive && (
                  <div className="relative z-10 h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-white animate-in fade-in duration-300">
                    {/* Top Corner Icon & Count */}
                    <div className="flex justify-end">
                      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-xs font-bold">
                        <Icon className="w-4 h-4 text-brand-accent" />
                        <span>{service.experienceCount} {lang === 'ar' ? 'تجارب موثقة' : 'Experiences'}</span>
                      </div>
                    </div>

                    {/* Bottom Lockup */}
                    <div className="space-y-4 max-w-xl">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                        {service.name[lang]}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed font-normal line-clamp-3">
                        {service.shortDesc[lang]}
                      </p>

                      {/* Pricing & Clickable Link */}
                      <div className="pt-4 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <span className="text-xs text-slate-300 block">
                            {t('fleet.startingFrom')}
                          </span>
                          <span className="text-white font-black text-2xl">
                            {service.startingPrice.toLocaleString()} {t('common.currency')}
                          </span>
                          <span className="text-xs text-slate-300 ms-1">
                            / {t('common.perHour')}
                          </span>
                        </div>

                        <Link
                          to={`/experiences?category=${service.slug}`}
                          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white bg-brand-accent hover:bg-[var(--brand-accent-active)] px-6 py-3 rounded-2xl transition-all shadow-md hover:shadow-lg group/btn shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{lang === 'ar' ? 'استكشف التجارب' : 'Explore Offerings'}</span>
                          <ArrowIcon className="w-4 h-4 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
};