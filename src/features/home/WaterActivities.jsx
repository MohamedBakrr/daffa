import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { experiencesData } from '../../data/mock/experiences';
import {
  Waves,
  ArrowRight,
  ArrowLeft,
  Star,
  MapPin,
  Sparkles,
  Zap,
  CheckCircle2
} from 'lucide-react';

export const WaterActivities = () => {
  const { t, lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  // Curate 3 authentic high-energy water sports & active sea adventures
  const activities = experiencesData.filter(
    exp => exp.id === 'exp-003' || exp.id === 'exp-008' || exp.id === 'exp-005'
  );

  // Persistent Selected State (Initial selection: first activity; DOES NOT collapse on mouse leave)
  const [selectedId, setSelectedId] = useState(activities[0]?.id || 'exp-003');

  return (
    <section id="water-activities" className="min-h-screen min-h-[100svh] flex flex-col justify-center py-20 lg:py-28 bg-[var(--bg-page)] border-b border-slate-200/60 relative overflow-hidden">

      {/* Background Subtle Nautical Texture */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#093b77_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <SectionHeading
            eyebrow={t('activities.eyebrow')}
            title={t('activities.title')}
            description={t('activities.description')}
            align="start"
            className="mb-0 max-w-2xl"
          />

          <Link
            to="/experiences?category=water-sports"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-slate-200 text-[var(--brand-secondary)] hover:bg-[var(--brand-secondary)] hover:text-white font-bold text-xs shadow-xs hover:shadow-md transition-all duration-200 shrink-0 group"
          >
            <span>{lang === 'ar' ? 'عرض جميع الأنشطة المائية' : 'View All Water Sports'}</span>
            <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-[-2px] rtl:group-hover:translate-x-[2px] transition-transform" />
          </Link>
        </div>

        {/* ======================================================== */}
        {/* INTERACTIVE EXPANDING CARDS (PERSISTENT SELECTED STATE)  })
        {/* ======================================================== */}
        <div className="flex flex-col lg:flex-row gap-5 items-stretch h-auto lg:h-[540px]">
          {activities.map((activity, index) => {
            const isSelected = selectedId === activity.id;

            return (
              <div
                key={activity.id}
                onMouseEnter={() => setSelectedId(activity.id)}
                onClick={() => setSelectedId(activity.id)}
                className={`relative rounded-3xl overflow-hidden transition-all duration-500 ease-out cursor-pointer group border border-slate-200/80 shadow-md hover:shadow-2xl ${
                  isSelected
                    ? 'lg:flex-[3.2] min-h-[480px] lg:min-h-0'
                    : 'lg:flex-1 min-h-[140px] lg:min-h-0'
                }`}
              >
                {/* Immersive Action Photography */}
                <img
                  src={activity.images[0]}
                  alt={activity.title[lang]}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Layered Vignette Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[var(--bg-page)] via-[var(--bg-page)]/60 to-black/30 transition-opacity duration-500 ${
                    isSelected ? 'opacity-95' : 'opacity-85 group-hover:opacity-75'
                  }`}
                />

                {/* Top Corner Meta Tag */}
                <div className="absolute top-4 start-4 sm:top-6 sm:start-6 z-10 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-brand-accent text-white text-xs font-black shadow-md flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>{activity.badge ? activity.badge[lang] : t('services.waterSports')}</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[var(--brand-secondary)] text-xs font-bold shadow-xs capitalize">
                    <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                    <span>{activity.destination}</span>
                  </span>
                </div>

                {/* Inactive State Vertical / Preview (Desktop) */}
                {!isSelected && (
                  <div className="hidden lg:flex absolute inset-0 z-10 flex-col justify-end p-6 text-white pointer-events-none">
                    <div className="space-y-3">
                      <div className="flex items-center gap-1 text-amber-300 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{activity.rating}</span>
                      </div>
                      <h3 className="font-black text-lg text-white leading-tight line-clamp-2">
                        {activity.title[lang]}
                      </h3>
                      <span className="text-xs text-slate-300 font-mono block">
                        {activity.price.toLocaleString()} {t('common.currency')}
                      </span>
                    </div>
                  </div>
                )}

                {/* Inactive State Horizontal Preview (Mobile) */}
                {!isSelected && (
                  <div className="lg:hidden absolute inset-0 z-10 flex items-center justify-between p-6 text-white pointer-events-none">
                    <div>
                      <h3 className="font-black text-lg text-white line-clamp-1">
                        {activity.title[lang]}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-300 mt-1">
                        <span className="text-amber-300 flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" /> {activity.rating}
                        </span>
                        <span>•</span>
                        <span className="capitalize">{activity.destination}</span>
                      </div>
                    </div>
                    <span className="text-xs text-amber-300 font-bold shrink-0">
                      {activity.price.toLocaleString()} {t('common.currency')}
                    </span>
                  </div>
                )}

                {/* Expanded State Full Rich Editorial Details */}
                {isSelected && (
                  <div className="relative z-10 h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-white animate-in fade-in duration-300">
                    {/* Top Right Rating Badge */}
                    <div className="flex justify-end">
                      <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/10">
                        <Star className="w-4 h-4 fill-amber-300" />
                        <span>{activity.rating}</span>
                        <span className="text-[10px] text-slate-400">({activity.reviewCount})</span>
                      </div>
                    </div>

                    {/* Bottom Content Narrative */}
                    <div className="space-y-4 max-w-xl">
                      <div>
                        <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-widest block mb-1">
                          {lang === 'ar' ? 'مغامرة سرعة وأدرينالين' : 'Speed & Adrenaline Rush'}
                        </span>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                          {activity.title[lang]}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal line-clamp-3">
                        {activity.description[lang]}
                      </p>

                      {/* Amenities Checklist */}
                      {activity.amenities && (
                        <div className="pt-1 flex flex-wrap gap-2 text-xs text-slate-200">
                          {activity.amenities[lang]?.slice(0, 3).map((item, i) => (
                            <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Pricing & CTA Button */}
                      <div className="pt-4 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <span className="text-xs text-slate-300 block font-medium">
                            {t('fleet.startingFrom')}
                          </span>
                          <div className="text-white font-black text-2xl sm:text-3xl">
                            {activity.price.toLocaleString()} {t('common.currency')}
                            <span className="text-xs font-normal text-slate-300 ms-1">
                              / {t(`common.${activity.priceUnit}`)}
                            </span>
                          </div>
                        </div>

                        <Link
                          to={`/experiences/${activity.id}`}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-accent hover:bg-[var(--brand-accent-active)] text-white font-bold text-xs shadow-lg hover:shadow-xl transition-all duration-200 shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{t('activities.exploreActivity')}</span>
                          <ArrowIcon className="w-3.5 h-3.5" />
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