import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { destinationsData } from '../../data/mock/destinations';
import { MapPin, ArrowRight, ArrowLeft, Sparkles, Compass } from 'lucide-react';

export const TopDestinations = () => {
  const { t, lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  // Persistent Selected State (Initial selection: Aswan; DOES NOT collapse on mouse leave)
  const [selectedDestId, setSelectedDestId] = useState(destinationsData[0]?.id || 'aswan');

  return (
    <section id="destinations" className="min-h-screen min-h-[100svh] flex flex-col justify-center py-20 lg:py-28 bg-[var(--bg-page)] border-b border-slate-200/60 relative overflow-hidden">

      {/* Subtle Background Water Caustic */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#093b77_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <SectionHeading
            eyebrow={t('destinations.eyebrow')}
            title={t('destinations.title')}
            description={t('destinations.description')}
            align="start"
            className="mb-0 max-w-2xl"
          />

          <Link
            to="/destinations"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-slate-200 text-[var(--brand-secondary)] hover:bg-[var(--brand-secondary)] hover:text-white font-bold text-xs shadow-xs hover:shadow-md transition-all duration-200 shrink-0 group"
          >
            <span>{lang === 'ar' ? 'استكشف كافة الوجهات' : 'View All Destinations'}</span>
            <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-[-2px] rtl:group-hover:translate-x-[2px] transition-transform" />
          </Link>
        </div>

        {/* ======================================================== */}
        {/* INTERACTIVE EXPANDING DESTINATION CARDS                  */}
        {/* ======================================================== */}
        <div className="flex flex-col lg:flex-row gap-4 items-stretch h-auto lg:h-[540px]">
          {destinationsData.map((dest, index) => {
            const isSelected = selectedDestId === dest.id;

            return (
              <div
                key={dest.id}
                onMouseEnter={() => setSelectedDestId(dest.id)}
                onClick={() => setSelectedDestId(dest.id)}
                className={`relative rounded-3xl overflow-hidden transition-all duration-500 ease-out cursor-pointer group border border-slate-200/80 shadow-md hover:shadow-2xl ${
                  isSelected
                    ? 'lg:flex-[3.5] min-h-[460px] lg:min-h-0'
                    : 'lg:flex-1 min-h-[140px] lg:min-h-0'
                }`}
              >
                {/* Large Immersive Destination Photography */}
                <img
                  src={dest.image}
                  alt={dest.name[lang]}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Vignette Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[var(--bg-page)] via-[var(--bg-page)]/50 to-black/25 transition-opacity duration-500 ${
                    isSelected ? 'opacity-95' : 'opacity-85 group-hover:opacity-75'
                  }`}
                />

                {/* Top Corner Meta Info */}
                <div className="absolute top-4 start-4 sm:top-6 sm:start-6 z-10 flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-white bg-slate-950/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/15">
                    0{index + 1}
                  </span>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent text-white text-xs font-bold shadow-md">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{dest.waterType[lang]}</span>
                    </span>
                  )}
                </div>

                {/* Inactive State Vertical Label (Desktop) */}
                {!isSelected && (
                  <div className="hidden lg:flex absolute inset-0 z-10 flex-col justify-end p-6 text-white pointer-events-none">
                    <div className="space-y-3">
                      <div className="w-8 h-8 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-brand-accent">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <h3 className="font-extrabold text-base text-white tracking-wide [writing-mode:vertical-rl] rotate-180 line-clamp-1 py-2">
                        {dest.name[lang]}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-300 block">
                        {dest.experienceCount} {lang === 'ar' ? 'رحلة' : 'trips'}
                      </span>
                    </div>
                  </div>
                )}

                {/* Inactive State Horizontal Label (Mobile) */}
                {!isSelected && (
                  <div className="lg:hidden absolute inset-0 z-10 flex items-center justify-between p-6 text-white pointer-events-none">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-brand-accent" />
                      <h3 className="font-black text-lg text-white">
                        {dest.name[lang]}
                      </h3>
                    </div>
                    <span className="text-xs text-amber-300 font-bold">
                      {dest.experienceCount} {lang === 'ar' ? 'تجارب' : 'Offerings'}
                    </span>
                  </div>
                )}

                {/* Active Expanded State Full Editorial Content */}
                {isSelected && (
                  <div className="relative z-10 h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-white animate-in fade-in duration-300">
                    {/* Top Right Experiences Count */}
                    <div className="flex justify-end">
                      <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-bold">
                        <Compass className="w-3.5 h-3.5 text-brand-accent" />
                        <span>{dest.experienceCount} {lang === 'ar' ? 'تجارب ومراكب' : 'Vessels & Trips'}</span>
                      </div>
                    </div>

                    {/* Bottom Narrative Lockup */}
                    <div className="space-y-4 max-w-xl">
                      <div>
                        <div className="flex items-center gap-1.5 text-brand-accent text-xs font-bold mb-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{dest.waterType[lang]}</span>
                        </div>
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                          {dest.name[lang]}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-slate-200 line-clamp-3 leading-relaxed font-normal">
                        {dest.description[lang]}
                      </p>

                      {/* Popular Highlights Tag */}
                      <div className="pt-1 flex flex-wrap gap-2 text-xs">
                        <span className="px-3 py-1 rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/15">
                          {dest.popularFor[lang]}
                        </span>
                      </div>

                      {/* Action Link */}
                      <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs font-bold text-white">
                        <Link
                          to={`/experiences?destination=${dest.id}`}
                          className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors text-sm font-bold"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{t('destinations.discoverDest')} {dest.name[lang]}</span>
                          <ArrowIcon className="w-4 h-4" />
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