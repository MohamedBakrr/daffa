import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { 
  ShieldCheck, 
  Anchor, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  Compass,
  FileCheck,
  LifeBuoy,
  ArrowRight,
  ArrowLeft,
  Award
} from 'lucide-react';

export const WhyChooseDaffa = () => {
  const { t, lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section id="why-choose-us" className="min-h-screen min-h-[100svh] flex flex-col justify-center py-20 lg:py-28 bg-white border-b border-slate-200/60 relative overflow-hidden">
      
      {/* Subtle Background Water Caustic / Nautical Grid */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#093b77_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 lg:mb-20 gap-8">
          <SectionHeading
            eyebrow={t('why.eyebrow')}
            title={t('why.title')}
            description={t('why.description')}
            align="start"
            className="mb-0 max-w-2xl"
          />

          {/* DAFFA Marine Standard Trust Seal */}
          <div className="inline-flex items-center gap-3.5 px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs self-start lg:self-end shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#093b77] text-white flex items-center justify-center shadow-xs">
              <Award className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-900 block leading-tight">
                {lang === 'ar' ? 'معايير دَفّة البحرية الصارمة' : 'The DAFFA Marine Standard'}
              </span>
              <span className="text-[11px] text-slate-500 block">
                {lang === 'ar' ? 'فحص يدوي واعتماد رسمي لجميع المراكب' : '100% Verified Vessels & Licensed Captains'}
              </span>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* EDITORIAL COMPOSITION: DOMINANT ANCHOR + BALANCED TRIO   */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* ------------------------------------------------------ */}
          {/* 1. VISUALLY DOMINANT PRIMARY VALUE PROPOSITION (7 COLS) */}
          {/* Benefit 1: Fully Verified Vessels                      */}
          {/* ------------------------------------------------------ */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl overflow-hidden bg-[#07182c] text-white border border-white/10 shadow-xl group transition-all duration-500 hover:shadow-2xl">
            
            {/* Top Showcase: Large Immersive Photography with Inspection Seal */}
            <div className="relative h-72 sm:h-80 md:h-96 overflow-hidden bg-slate-950">
              <img
                src="https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=1200&q=80"
                alt={t('why.item1Title')}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07182c] via-[#07182c]/40 to-transparent" />

              {/* Floating Verification Stamp */}
              <div className="absolute top-5 start-5 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#093b77] text-xs font-black shadow-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{lang === 'ar' ? 'معيار الأمان الأول' : 'Primary Safety Standard'}</span>
              </div>

              {/* Verified Vessel Watermark Pill */}
              <div className="absolute bottom-5 start-5 end-5 flex items-center justify-between text-xs text-white">
                <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/15">
                  <LifeBuoy className="w-4 h-4 text-brand-orange" />
                  <span className="font-bold">
                    {lang === 'ar' ? 'فحص يدوي شامل لكل مركب' : 'Comprehensive Manual Inspection'}
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-slate-300 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  <FileCheck className="w-3.5 h-3.5 text-amber-300" />
                  <span>{lang === 'ar' ? 'تراخيص سارية' : 'Valid Licenses'}</span>
                </div>
              </div>
            </div>

            {/* Bottom Editorial Narrative & Three Verification Checkpoints */}
            <div className="p-7 sm:p-10 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/20 text-brand-orange flex items-center justify-center font-black text-sm">
                    01
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                    {t('why.item1Title')}
                  </h3>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
                  {t('why.item1Desc')}
                </p>
              </div>

              {/* Three Authentic Verification Checkpoints */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white leading-snug">
                      {lang === 'ar' ? 'ترخيص ملاحة رسمي' : 'Active Marine License'}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {lang === 'ar' ? 'معتمد من هيئات النقل النهري والبحري' : 'Certified by official port authorities'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white leading-snug">
                      {lang === 'ar' ? 'سترات وتجهيزات نجاة' : 'Life Vests & Safety Gear'}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {lang === 'ar' ? 'مطابقة للعدد الكامل لركاب الرحلة' : 'Fully stocked for all passengers'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white leading-snug">
                      {lang === 'ar' ? 'نظافة ومرافق معقمة' : 'Facility Cleanliness'}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {lang === 'ar' ? 'معايير فندقية لراحة ضيوفك' : 'Hospitality standards for every trip'}
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* ------------------------------------------------------ */}
          {/* 2. THE THREE COMPLEMENTARY EDITORIAL BENEFITS (5 COLS) */}
          {/* Varied Visual Hierarchy: Skippers, Packages, Flow      */}
          {/* ------------------------------------------------------ */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* CARD 2: Certified Skippers & Hospitality Crew */}
            <div className="p-7 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#093b77]/10 text-[#093b77] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Anchor className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-slate-400 font-mono">02</span>
                  </div>

                  {/* Route Badge */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/70 text-[#093b77] text-[11px] font-bold">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'النيل والبحر الأحمر' : 'Nile & Red Sea'}</span>
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-2.5 group-hover:text-[#093b77] transition-colors">
                  {t('why.item2Title')}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {t('why.item2Desc')}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>{lang === 'ar' ? 'خبرة ملاحية موثقة' : 'Verified Maritime Experience'}</span>
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {lang === 'ar' ? 'قباطنة مرخصون' : 'Licensed Skippers'}
                </span>
              </div>
            </div>

            {/* CARD 3: Flexible & Customized Packages (Warm Sand Tone) */}
            <div className="p-7 rounded-3xl bg-[#fdfbf7] border border-amber-200/70 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-brand-orange flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-slate-400 font-mono">03</span>
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 text-[11px] font-bold">
                    {lang === 'ar' ? 'مرونة تامة' : 'Total Flexibility'}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-2.5 group-hover:text-brand-orange transition-colors">
                  {t('why.item3Title')}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {t('why.item3Desc')}
                </p>
              </div>

              {/* Itinerary Tags directly reflecting the description */}
              <div className="mt-5 pt-4 border-t border-amber-200/50 flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-amber-200/60 text-[11px] font-semibold text-slate-700">
                  {lang === 'ar' ? 'جولة غروب ساعتين' : '2-Hour Sunset Cruise'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-amber-200/60 text-[11px] font-semibold text-slate-700">
                  {lang === 'ar' ? 'رحلة يوم كامل' : 'Full-Day Voyage'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-amber-200/60 text-[11px] font-semibold text-slate-700">
                  {lang === 'ar' ? 'وجبات وضيافة مخصصة' : 'Custom Dining & Decor'}
                </span>
              </div>
            </div>

            {/* CARD 4: Effortless & Fast Request Flow (Crisp Concierge Card) */}
            <div className="p-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-black text-slate-400 font-mono">04</span>
                  </div>

                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 text-[11px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{lang === 'ar' ? 'طلب في دقيقة واحدة' : '1-Minute Request'}</span>
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-2.5 group-hover:text-emerald-700 transition-colors">
                  {t('why.item4Title')}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {t('why.item4Desc')}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium">
                  {lang === 'ar' ? 'تواصل شخصي من منسق الرحلة' : 'Direct Trip Concierge Contact'}
                </span>
                <span className="font-bold text-[#093b77] inline-flex items-center gap-1 group-hover:translate-x-[-2px] rtl:group-hover:translate-x-[2px] transition-transform">
                  <span>{lang === 'ar' ? 'بدون تعقيد' : 'Seamless'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
