import React, { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Anchor, ShieldCheck, Compass, Users, Sparkles, Plus } from 'lucide-react';

export const AboutPreview = () => {
  const { lang, dir } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const aboutPanels = [
    {
      id: 'captains',
      title: {
        ar: 'ربابنة محليون بخبرة موروثة',
        en: 'Authentic Local Captains'
      },
      subtitle: {
        ar: 'خبراء يعرفون كل منحنى في النيل وأسرار شعاب البحر الأحمر',
        en: 'Seasoned skippers who know every bend of the river and hidden coral reefs.'
      },
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
      icon: Users,
      badge: '01'
    },
    {
      id: 'fleet',
      title: {
        ar: 'من الفلوكة التراثية إلى اليخت الفاخر',
        en: 'From Felucca to Luxury Yacht'
      },
      subtitle: {
        ar: 'اختر المركب الذي يكتب فصلاً جديداً من قصتك البحرية',
        en: 'Choose the vessel that perfectly fits your journey and personal aesthetic.'
      },
      image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1200&q=80',
      icon: Anchor,
      badge: '02'
    },
    {
      id: 'waters',
      title: {
        ar: 'النيل والبحر الأحمر في منصة واحدة',
        en: 'Two Waterways, One Gateway'
      },
      subtitle: {
        ar: 'من هدوء ضفاف أسوان التاريخية إلى زرقة ساحل الغردقة وشرم الشيخ',
        en: 'From peaceful Aswan Nile waters to the vibrant coasts of the Red Sea.'
      },
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      icon: Compass,
      badge: '03'
    },
    {
      id: 'tailored',
      title: {
        ar: 'رحلات خاصة وتجارب مفصلة',
        en: 'Bespoke Private Journeys'
      },
      subtitle: {
        ar: 'مسارات ومواعيد مصممة بالكامل حول رغباتك ومناسباتك',
        en: 'Flexible timing, custom itineraries, and celebrations shaped around you.'
      },
      image: 'https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?auto=format&fit=crop&w=1200&q=80',
      icon: Sparkles,
      badge: '04'
    },
    {
      id: 'trust',
      title: {
        ar: 'بساطة الحجز وموثوقية التجربة',
        en: 'Seamless Digital Booking'
      },
      subtitle: {
        ar: 'حدد رغبتك بكل سهولة ونحن نتولى تنسيق المركب والقبطان المعتمد',
        en: 'Tell us your plan and we handle the boat, safety checks, and local crew.'
      },
      image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
      icon: ShieldCheck,
      badge: '05'
    }
  ];

  return (
    <section
      id="about"
      className="relative min-h-[100svh] py-24 sm:py-32 flex flex-col justify-center bg-[#102D55] text-white overflow-hidden"
    >
      {/* Background Architectural Typographic Watermark */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none select-none z-0 opacity-[0.04]">
        <span className="text-[32vw] font-black leading-none tracking-tighter text-white">
          DAFFA
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#F1FF39] uppercase mb-3">
            {lang === 'ar' ? 'ما هي دَفّة' : 'WHAT IS DAFFA'}
          </p>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-4">
            {lang === 'ar' ? 'من نحن' : 'About us'}
          </h2>
          <p className="text-sm sm:text-base text-[#A6CDE8] font-medium leading-relaxed">
            {lang === 'ar'
              ? 'دَفّة هي بوابتك الرقمية الأولى لاستئجار المراكب واليخوت عبر النيل والبحر الأحمر في مصر، نجمع بين خبرة القادة المحليين والتكنولوجيا الذكية.'
              : "DAFFA is Egypt's premier digital gateway for boat and yacht rentals across the Nile and Red Sea, merging local captain expertise with modern seamless booking."}
          </p>
        </div>

        {/* ACCORDION SLIDER CONTAINER */}
        <div className="flex flex-col lg:flex-row gap-3 h-[600px] lg:h-[520px] w-full">
          {aboutPanels.map((panel, idx) => {
            const isExpanded = activeIndex === idx;
            const Icon = panel.icon;

            return (
              <div
                key={panel.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] flex flex-col justify-between p-6 ${
                  isExpanded
                    ? 'flex-[5] bg-[#1E4070] shadow-2xl ring-2 ring-[#F1FF39]/60'
                    : 'flex-[1] bg-[#0c2444] hover:bg-[#14335c]'
                }`}
              >
                {/* Background Image for Expanded State with Smooth Crossfade */}
                <div
                  className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
                    isExpanded ? 'opacity-40' : 'opacity-0'
                  }`}
                >
                  <img
                    src={panel.image}
                    alt={panel.title[lang]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102D55] via-[#102D55]/60 to-transparent" />
                </div>

                {/* Top Bar of Panel */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#F1FF39] text-[#0B192C] font-black text-xs flex items-center justify-center shrink-0">
                      {panel.badge}
                    </span>
                    {isExpanded && (
                      <span className="text-xs uppercase font-extrabold tracking-wider text-[#A6CDE8] flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5" />
                        {lang === 'ar' ? 'معيار دَفّة' : 'DAFFA Standard'}
                      </span>
                    )}
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-transform duration-500 shrink-0 ${
                      isExpanded ? 'rotate-45 bg-white text-[#0B192C]' : 'text-white/60'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </div>

                {/* Collapsed Vertical Title (Visible on Large Screens when not expanded) */}
                {!isExpanded && (
                  <div className="hidden lg:flex items-center justify-center flex-1 my-auto">
                    <h3
                      className="text-xl font-black text-[#A6CDE8] whitespace-nowrap tracking-wide"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: dir === 'rtl' ? 'rotate(180deg)' : 'rotate(180deg)',
                      }}
                    >
                      {panel.title[lang]}
                    </h3>
                  </div>
                )}

                {/* Expanded Content: Title, Image Preview, and Description Below */}
                <div
                  className={`relative z-10 transition-all duration-500 ${
                    isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <h3 className="text-2xl sm:text-3xl font-black text-white mb-2 leading-snug">
                    {panel.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A6CDE8] max-w-xl font-medium leading-relaxed bg-[#07182c]/60 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                    {panel.subtitle[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
