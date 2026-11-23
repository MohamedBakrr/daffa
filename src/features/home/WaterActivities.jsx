import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { Waves, Plus, ArrowRight, ArrowLeft, Zap, Sparkles } from 'lucide-react';

export const WaterActivities = () => {
  const { lang, dir } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const activityPanels = [
    {
      id: 'jetski',
      badge: '01',
      title: {
        ar: 'جت سكي وسفاري السرعة',
        en: 'Jet Ski & High-Speed Safari'
      },
      desc: {
        ar: 'انطلاق حر فوق أمواج البحر الأحمر مع أحدث معدات السلامة ومدربين محترفين.',
        en: 'High-octane throttle across open Red Sea waters with professional safety guides.'
      },
      image: 'https://images.unsplash.com/photo-1559310589-2673bfe16970?auto=format&fit=crop&w=1200&q=80',
      duration: { ar: 'ساعة واحدة', en: '1 Hour' },
      price: { ar: '900 ج.م', en: '900 EGP' }
    },
    {
      id: 'diving',
      badge: '02',
      title: {
        ar: 'غوص سكوبا واستكشاف الشعاب',
        en: 'Scuba Diving & Coral Exploration'
      },
      desc: {
        ar: 'اكتشف حطام السفن التاريخية والشعاب المرجانية الساحرة في محمية رأس محمد.',
        en: 'Descend into world-famous coral reefs and marine nature reserves.'
      },
      image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=1200&q=80',
      duration: { ar: '3 ساعات', en: '3 Hours' },
      price: { ar: '1,500 ج.م', en: '1,500 EGP' }
    },
    {
      id: 'kayak',
      badge: '03',
      title: {
        ar: 'كاياك وتجديف نهري هادئ',
        en: 'Nile Kayak & Paddleboarding'
      },
      desc: {
        ar: 'تجديف انسيابي بين جزر أسوان الصخرية وأشجار النخيل في أجواء شروق ساحرة.',
        en: 'Glide silently between ancient Nile granite boulders and peaceful riverbanks.'
      },
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      duration: { ar: 'ساعتان', en: '2 Hours' },
      price: { ar: '450 ج.م', en: '450 EGP' }
    },
    {
      id: 'parasail',
      badge: '04',
      title: {
        ar: 'باراسيلينج والتحليق الشراعي',
        en: 'Coastal Parasailing'
      },
      desc: {
        ar: 'إطلالة بانورامية لا تُنسى من السماء على صفحة البحر والساحل الذهبي.',
        en: 'Soar high above azure coastal waters with stunning panoramic aerial views.'
      },
      image: 'https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?auto=format&fit=crop&w=1200&q=80',
      duration: { ar: '30 دقيقة', en: '30 Mins' },
      price: { ar: '850 ج.م', en: '850 EGP' }
    },
    {
      id: 'fishing',
      badge: '05',
      title: {
        ar: 'رحلات صيد الأسماك في الفجر',
        en: 'Early Dawn Fishing Trip'
      },
      desc: {
        ar: 'سكون الفجر ومياه بكر مع ريس يعرف أماكن أفضل الصيد في النيل والبحر.',
        en: 'Quiet dawn waters with seasoned captains who know every active fishing spot.'
      },
      image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80',
      duration: { ar: '4 ساعات', en: '4 Hours' },
      price: { ar: '1,200 ج.م', en: '1,200 EGP' }
    }
  ];

  return (
    <section
      id="activities"
      className="relative min-h-[100svh] py-24 sm:py-32 flex flex-col justify-center bg-[#1E4070] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#F1FF39] uppercase mb-2">
              {lang === 'ar' ? 'أنشطة وتجارب مائية' : 'DISCOVER BEST ACTIVITIES'}
            </p>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {lang === 'ar' ? 'أفضل الأنشطة المائية في الممرات المائية' : 'Best Activities at Waterways'}
            </h2>
            <p className="text-sm sm:text-base text-[#A6CDE8] mt-2 font-medium">
              {lang === 'ar'
                ? 'حرك مؤشر الماوس فوق أي نشاط لاستكشاف التفاصيل والأسعار الحصرية'
                : 'Hover or tap any card to reveal details, durations, and exclusive rates.'}
            </p>
          </div>

          <Link
            to="/experiences?category=water-sports"
            className="self-start md:self-end px-6 py-3 rounded-full bg-white/10 hover:bg-[#F1FF39] text-white hover:text-[#0B192C] font-extrabold text-xs sm:text-sm tracking-wide border border-white/20 transition-all flex items-center gap-2"
          >
            <span>{lang === 'ar' ? 'كافة الأنشطة المائية' : 'View all water sports'}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>

        {/* ACCORDION SLIDER (Matching About Us pattern) */}
        <div className="flex flex-col lg:flex-row gap-3 h-[600px] lg:h-[520px] w-full">
          {activityPanels.map((activity, idx) => {
            const isExpanded = activeIndex === idx;

            return (
              <div
                key={activity.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] flex flex-col justify-between p-6 ${
                  isExpanded
                    ? 'flex-[5] bg-[#102D55] shadow-2xl ring-2 ring-[#F1FF39]/70'
                    : 'flex-[1] bg-[#0f2d52] hover:bg-[#153a66]'
                }`}
              >
                {/* Background Image for Active Card */}
                <div
                  className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
                    isExpanded ? 'opacity-45' : 'opacity-0'
                  }`}
                >
                  <img
                    src={activity.image}
                    alt={activity.title[lang]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102D55] via-[#102D55]/60 to-transparent" />
                </div>

                {/* Top Bar */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#F1FF39] text-[#0B192C] font-black text-xs flex items-center justify-center shrink-0">
                      {activity.badge}
                    </span>
                    {isExpanded && (
                      <span className="text-xs uppercase font-extrabold tracking-wider text-[#A6CDE8] flex items-center gap-1.5">
                        <Waves className="w-3.5 h-3.5 text-[#F1FF39]" />
                        <span>{activity.duration[lang]}</span>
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

                {/* Vertical Title for Collapsed Panels */}
                {!isExpanded && (
                  <div className="hidden lg:flex items-center justify-center flex-1 my-auto">
                    <h3
                      className="text-xl font-black text-[#A6CDE8] whitespace-nowrap tracking-wide"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                    >
                      {activity.title[lang]}
                    </h3>
                  </div>
                )}

                {/* Expanded Card Details */}
                <div
                  className={`relative z-10 transition-all duration-500 ${
                    isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-[#07182c]/75 backdrop-blur-md p-5 rounded-2xl border border-white/10">
                    <div className="max-w-md">
                      <h3 className="text-2xl sm:text-3xl font-black text-white mb-2 leading-snug">
                        {activity.title[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A6CDE8] leading-relaxed">
                        {activity.desc[lang]}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center sm:flex-col sm:items-end justify-between sm:justify-center gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/10">
                      <span className="text-lg sm:text-2xl font-black text-[#F1FF39]">
                        {activity.price[lang]}
                      </span>
                      <Link
                        to="/booking"
                        className="px-5 py-2.5 rounded-full bg-[#F1FF39] text-[#0B192C] font-black text-xs hover:scale-105 transition-transform"
                      >
                        {lang === 'ar' ? 'حجز النشاط' : 'Book Activity'}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
