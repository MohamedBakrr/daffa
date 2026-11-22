import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { experiencesData } from '../../data/mock/experiences';
import {
  Users,
  Ruler,
  Compass,
  Star,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Anchor,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Zap
} from 'lucide-react';

export const FleetSection = () => {
  const { t, lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  // Curate all authentic boat and vessel experiences
  const allFleetBoats = experiencesData.filter(
    exp => exp.category === 'private-boats' || exp.category === 'travel-boats' || exp.category === 'special-occasions' || exp.category === 'fishing-boats'
  );

  // Filter state for quick interactive discovery
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredBoats = activeFilter === 'all'
    ? allFleetBoats
    : allFleetBoats.filter(b => b.category === activeFilter);

  // Featured flagship boat (first boat in current filter, or Majesty 56)
  const flagshipBoat = filteredBoats[0] || allFleetBoats[0];
  const companionBoats = filteredBoats.slice(1);

  const filterTabs = [
    { id: 'all', label: { ar: 'كافة الأسطول', en: 'All Fleet' } },
    { id: 'private-boats', label: { ar: 'يخوت خاصة فاخرة', en: 'Private Luxury Yachts' } },
    { id: 'travel-boats', label: { ar: 'دهبيات وسفن سياحية', en: 'Heritage Cruises & Dahabiyas' } },
    { id: 'special-occasions', label: { ar: 'يخوت المناسبات والغروب', en: 'Sunset & Occasions' } }
  ];

  return (
    <section id="fleet" className="min-h-screen min-h-[100svh] flex flex-col justify-center py-20 lg:py-28 bg-[var(--bg-page)] border-b border-slate-200/60 relative overflow-hidden">

      {/* Subtle Background Nautical Grid */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#093b77_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 lg:mb-16 gap-8">
          <SectionHeading
            eyebrow={t('fleet.eyebrow')}
            title={t('fleet.title')}
            description={t('fleet.description')}
            align="start"
            className="mb-0 max-w-2xl"
          />

          {/* Interactive Fleet Filter Pills & Full Catalog Link */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 p-1.5 bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-x-auto max-w-full">
              {filterTabs.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-[var(--brand-secondary)] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>

            <Link
              to="/experiences?category=private-boats"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-slate-200/80 text-[var(--brand-secondary)] hover:bg-[var(--brand-secondary)] hover:text-white font-bold text-xs shadow-xs transition-all duration-200 shrink-0"
            >
              <span>{t('fleet.viewAllFleet')}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ======================================================== */}
        {/* EDITORIAL FLEET SHOWCASE: ASYMMETRIC COMPOSITION         */}
        {/* ======================================================== */}
        <div className="space-y-10">

          {/* 1. THE FLAGSHIP FEATURE VESSEL (Monumental Lead) */}
          {flagshipBoat && (
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl hover:shadow-2xl transition-all duration-500 group">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[460px] sm:min-h-[520px]">

                {/* Large Panoramic Vessel Photography (7 cols) */}
                <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-auto overflow-hidden bg-slate-950 order-1">
                  <img
                    src={flagshipBoat.images[0]}
                    alt={flagshipBoat.title[lang]}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-[var(--bg-page)]/80 via-transparent to-black/20 rtl:lg:bg-gradient-to-r opacity-90" />

                  {/* Top Badges */}
                  <div className="absolute top-5 start-5 flex flex-wrap items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-brand-accent text-white text-xs font-black shadow-md flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'اليخت الريادي البارز' : 'Flagship Showcase'}</span>
                    </span>
                    {flagshipBoat.badge && (
                      <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[var(--brand-secondary)] text-xs font-bold shadow-xs">
                        {flagshipBoat.badge[lang]}
                      </span>
                    )}
                  </div>

                  {/* Rating & Coordinates Bottom Overlay */}
                  <div className="absolute bottom-5 start-5 end-5 flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-1.5 font-semibold bg-[var(--bg-page)]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20">
                      <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                      <span className="capitalize">{flagshipBoat.destination}</span>
                    </div>

                    <div className="flex items-center gap-1 bg-amber-400 text-slate-950 px-2.5 py-1 rounded-xl font-bold shadow-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-300" />
                      <span>{flagshipBoat.rating}</span>
                      <span className="text-[10px] opacity-75">({flagshipBoat.reviewCount})</span>
                    </div>
                  </div>
                </div>

                {/* Structured Vessel Specs & Editorial Narrative (5 cols) */}
                <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-white text-slate-900 order-2">
                  <div className="space-y-5">

                    <div>
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        {flagshipBoat.category === 'travel-boats'
                          ? (lang === 'ar' ? 'سفينة نيلية تراثية' : 'Nile Heritage Vessel')
                          : (lang === 'ar' ? 'يخت سياحي معتمد' : 'Certified Luxury Cruiser')}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight group-hover:text-[var(--brand-secondary)] transition-colors">
                        {flagshipBoat.title[lang]}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {flagshipBoat.description[lang]}
                    </p>

                    {/* Essential Comparison Specs Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 px-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                      <div>
                        <div className="flex items-center justify-center gap-1 text-slate-400 mb-0.5">
                          <Users className="w-3.5 h-3.5 text-[var(--brand-secondary)]" />
                        </div>
                        <span className="text-sm font-extrabold text-slate-900">{flagshipBoat.capacity}</span>
                        <span className="text-[10px] text-slate-500 block">{t('common.guests')}</span>
                      </div>

                      <div className="border-s border-slate-200/80">
                        <div className="flex items-center justify-center gap-1 text-slate-400 mb-0.5">
                          <Ruler className="w-3.5 h-3.5 text-brand-accent" />
                        </div>
                        <span className="text-sm font-extrabold text-slate-900">{flagshipBoat.length}m</span>
                        <span className="text-[10px] text-slate-500 block">{t('fleet.length')}</span>
                      </div>

                      <div className="border-s border-slate-200/80">
                        <div className="flex items-center justify-center gap-1 text-slate-400 mb-0.5">
                          <Compass className="w-3.5 h-3.5 text-emerald-600" />
                        </div>
                        <span className="text-sm font-extrabold text-slate-900">{flagshipBoat.cabins}</span>
                        <span className="text-[10px] text-slate-500 block">{t('common.cabins')}</span>
                      </div>

                      <div className="border-s border-slate-200/80">
                        <div className="flex items-center justify-center gap-1 text-slate-400 mb-0.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                        </div>
                        <span className="text-sm font-extrabold text-emerald-600">{lang === 'ar' ? 'معتمد' : 'Vetted'}</span>
                        <span className="text-[10px] text-slate-500 block">{t('fleet.captainIncluded')}</span>
                      </div>
                    </div>

                    {/* Key Highlights Checklist */}
                    <div className="space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{flagshipBoat.amenities[lang][0]}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{flagshipBoat.included[lang][0]}</span>
                      </div>
                    </div>

                  </div>

                  {/* Pricing Breakdown & Action Buttons */}
                  <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] text-slate-400 font-medium block">
                        {t('fleet.startingFrom')}
                      </span>
                      <div className="text-[var(--brand-secondary)] font-black text-2xl">
                        {flagshipBoat.price.toLocaleString()} {t('common.currency')}
                        <span className="text-xs font-normal text-slate-500 ms-1">
                          / {t(`common.${flagshipBoat.priceUnit}`)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Link
                        to={`/experiences/${flagshipBoat.id}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--brand-secondary)] hover:bg-[darken:#093b77,3] text-white font-bold text-xs shadow-md transition-all duration-200 hover:scale-105"
                      >
                        <span>{t('common.viewDetails')}</span>
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </Link>

                      <Link
                        to={`/booking/${flagshipBoat.id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-orange-50 hover:bg-brand-accent hover:text-white text-brand-accent font-bold text-xs border border-brand-accent/20 transition-colors"
                      >
                        <Anchor className="w-3.5 h-3.5" />
                        <span>{t('common.bookTrip')}</span>
                      </Link>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* 2. ASYMMETRIC COMPANION FLEET GRID (Diverse Cards & Image Ratios) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {companionBoats.map((boat, idx) => {

              // Asymmetric visual styling per card to avoid clone feeling
              const isDarkAccent = idx === 1;

              return (
                <div
                  key={boat.id}
                  className={`rounded-3xl overflow-hidden border transition-all duration-500 flex flex-col justify-between group shadow-md hover:shadow-xl ${
                    isDarkAccent
                      ? 'bg-[var(--bg-page)] text-slate-900 border-slate-200/10'
                      : 'bg-white text-slate-900 border-slate-200/90'
                  }`}
                >
                  {/* Image Container with Dynamic Crop */}
                  <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-950">
                    <img
                      src={boat.images[0]}
                      alt={boat.title[lang]}
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-page)]/75 via-transparent to-black/20" />

                    {/* Top Badges */}
                    <div className="absolute top-4 start-4 flex items-center gap-2">
                      {boat.badge && (
                        <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[var(--brand-secondary)] text-xs font-bold shadow-xs">
                          {boat.badge[lang]}
                        </span>
                      )}
                    </div>

                    {/* Rating Top End */}
                    <div className="absolute top-4 end-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-300" />
                      <span>{boat.rating}</span>
                    </div>

                    {/* Destination Bottom */}
                    <div className="absolute bottom-3 start-4 flex items-center gap-1 text-white text-xs font-semibold drop-shadow-sm">
                      <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                      <span className="capitalize">{boat.destination}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <h4 className={`font-black text-lg leading-tight line-clamp-1 transition-colors ${
                        isDarkAccent ? 'text-slate-900 group-hover:text-[var(--brand-accent)]' : 'text-slate-900 group-hover:text-[var(--brand-secondary)]'}
                      }`}>
                        {boat.title[lang]}
                      </h4>

                      <p className={`text-xs line-clamp-2 leading-relaxed ${
                        isDarkAccent ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                        {boat.description[lang]}
                      </p>

                      {/* Scannable Comparison Specs */}
                      <div className={`grid grid-cols-3 gap-2 py-2.5 px-3 rounded-2xl text-center border ${
                        isDarkAccent
                          ? 'bg-white/10 border-white/10 text-white'
                          : 'bg-slate-50 border-slate-100 text-slate-800'
                      }`}>
                        <div>
                          <span className={`text-[10px] block ${isDarkAccent ? 'text-slate-400' : 'text-slate-400'}`}>
                            {t('common.guests')}
                          </span>
                          <span className="text-xs font-bold">{boat.capacity}</span>
                        </div>
                        <div className={isDarkAccent ? 'border-x border-white/10' : 'border-x border-slate-200/80'}>
                          <span className={`text-[10px] block ${isDarkAccent ? 'text-slate-400' : 'text-slate-400'}`}>
                            {t('fleet.length')}
                          </span>
                          <span className="text-xs font-bold">{boat.length}m</span>
                        </div>
                        <div>
                          <span className={`text-[10px] block ${isDarkAccent ? 'text-slate-400' : 'text-slate-400'}`}>
                            {t('common.cabins')}
                          </span>
                          <span className="text-xs font-bold">{boat.cabins}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Price & Detail CTA */}
                    <div className={`pt-4 border-t flex items-center justify-between ${
                      isDarkAccent ? 'border-white/15' : 'border-slate-100'
                    }`}>
                      <div>
                        <span className={`text-[10px] block font-medium ${
                          isDarkAccent ? 'text-slate-400' : 'text-slate-400'
                        }`}>
                          {t('fleet.startingFrom')}
                        </span>
                        <div className={`font-black text-lg ${
                          isDarkAccent ? 'text-amber-300' : 'text-[var(--brand-secondary)]'
                        }`}>
                          {boat.price.toLocaleString()} {t('common.currency')}
                          <span className="text-[10px] font-normal opacity-75 ms-1">
                            / {t(`common.${boat.priceUnit}`)}
                          </span>
                        </div>
                      </div>

                      <Link
                        to={`/experiences/${boat.id}`}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                          isDarkAccent
                            ? 'bg-white text-slate-900 hover:bg-brand-accent'
                            : 'bg-[var(--brand-secondary)] text-white hover:bg-[darken:#093b77,3]'
                        }`}
                      >
                        <span>{t('common.viewDetails')}</span>
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};