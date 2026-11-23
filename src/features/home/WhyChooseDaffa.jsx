import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  ShieldCheck,
  Anchor,
  Compass,
  Users,
  Award,
  ArrowRight,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';

export const WhyChooseDaffa = () => {
  const { lang, dir } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const reasons = [
    {
      id: 'captains',
      num: '01',
      title: {
        ar: 'ربابنة وقادة معتمدون',
        en: 'Certified Local Skippers'
      },
      desc: {
        ar: 'قادة محترفون يتمتعون بخبرة أجيال ومعرفة عميقة بكل تيارات وشعاب المياه.',
        en: 'Generational skippers with official licensing and intimate water knowledge.'
      },
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80',
      icon: Users
    },
    {
      id: 'inspected',
      num: '02',
      title: {
        ar: 'فحص دوري ومعايير أمان',
        en: 'Rigorous Safety Checks'
      },
      desc: {
        ar: 'جميع المراكب واليخوت تخضع لفحص ميداني دوري ومجهزة بوسائل نجاة كاملة.',
        en: 'Every vessel undergoes regular physical audits and carries full safety gear.'
      },
      image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1400&q=80',
      icon: ShieldCheck
    },
    {
      id: 'custom',
      num: '03',
      title: {
        ar: 'رحلات مصممة حسب رغبتك',
        en: 'Tailored Journeys'
      },
      desc: {
        ar: 'تحديد المسار، التوقيت، ووجبات الضيافة بما يلائم احتفالك وتطلعاتك.',
        en: 'Custom departure times, catering, and bespoke routes designed for you.'
      },
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
      icon: Compass
    },
    {
      id: 'transparent',
      num: '04',
      title: {
        ar: 'أسعار واضحة دون مفاجآت',
        en: 'Transparent Pricing'
      },
      desc: {
        ar: 'عروض أسعار شفافة ومباشرة بدون عمولات خفية أو تكاليف غير معلنة.',
        en: 'Direct clear pricing without hidden fees or unexpected charges.'
      },
      image: 'https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?auto=format&fit=crop&w=1400&q=80',
      icon: Award
    },
    {
      id: 'instant',
      num: '05',
      title: {
        ar: 'تأكيد حجز سريع ودعم متواصل',
        en: 'Instant Support'
      },
      desc: {
        ar: 'فريق خدمة عملاء متواجد على مدار الساعة لضمان راحة بالك طوال الرحلة.',
        en: 'Dedicated support team ready to assist before, during, and after your trip.'
      },
      image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1400&q=80',
      icon: Anchor
    }
  ];

  const stats = [
    { value: '150+', label: { ar: 'مركب ويخت معتمد', en: 'Verified Vessels' } },
    { value: '100%', label: { ar: 'ربابنة محليون مرخصون', en: 'Licensed Captains' } },
    { value: '2,500+', label: { ar: 'ساعة إبحار ناجحة', en: 'Sailing Hours' } },
    { value: '4.9★', label: { ar: 'متوسط تقييم المسافرين', en: 'Guest Rating' } }
  ];

  return (
    <section
      id="why-choose-us"
      className="relative min-h-[100svh] py-24 sm:py-32 flex flex-col justify-center bg-[#102D55] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#F1FF39] uppercase mb-2">
              {lang === 'ar' ? 'لماذا دَفّة' : 'WHY CHOOSING US'}
            </p>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {lang === 'ar' ? 'لماذا تختار الإبحار معنا؟' : 'Why Choose DAFFA'}
            </h2>
            <p className="text-sm sm:text-base text-[#A6CDE8] mt-2 font-medium">
              {lang === 'ar'
                ? 'نكتشف روح المياه المصرية عبر تجارب آمنة، موثوقة، وقادة محليين حقيقيين.'
                : "Discover the soul of Egypt's waters with authentic captains and trusted service."}
            </p>
          </div>

          <Link
            to="/booking"
            className="self-start md:self-end px-7 py-3.5 rounded-full bg-[#F1FF39] hover:bg-[#e6f42a] text-[#0B192C] font-black text-sm tracking-wide shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
          >
            <span>{lang === 'ar' ? 'احجز معنا الآن' : 'Book with us'}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>

        {/* 1. INTERACTIVE IMAGE-FILL PANELS (daffa.pro style) */}
        <div className="relative rounded-3xl overflow-hidden min-h-[440px] sm:min-h-[480px] bg-[#07182c] border border-white/15 shadow-2xl flex flex-col lg:flex-row">
          {/* Active Background Image Fill with smooth transition */}
          <div className="absolute inset-0 pointer-events-none transition-all duration-700">
            <img
              src={reasons[hoveredIndex]?.image}
              alt={reasons[hoveredIndex]?.title[lang]}
              className="w-full h-full object-cover opacity-35 scale-105 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07182c] via-[#07182c]/70 to-[#07182c]/40" />
          </div>

          {/* Interactive Pillars */}
          {reasons.map((item, idx) => {
            const isHovered = hoveredIndex === idx;
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onClick={() => setHoveredIndex(idx)}
                className={`relative z-10 flex-1 p-6 sm:p-8 flex flex-col justify-between cursor-pointer border-b lg:border-b-0 lg:border-r rtl:lg:border-l rtl:lg:border-r-0 border-white/10 transition-all duration-500 ${
                  isHovered
                    ? 'bg-[#1E4070]/50 backdrop-blur-xs ring-1 ring-[#F1FF39]/30'
                    : 'hover:bg-white/5'
                }`}
              >
                {/* Number & Icon */}
                <div className="flex items-center justify-between mb-8">
                  <span
                    className={`font-mono text-2xl sm:text-3xl font-black transition-colors ${
                      isHovered ? 'text-[#F1FF39]' : 'text-white/40'
                    }`}
                  >
                    {item.num}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                      isHovered ? 'bg-[#F1FF39] text-[#0B192C]' : 'bg-white/10 text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white mb-2 leading-tight">
                    {item.title[lang]}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm text-[#A6CDE8] leading-relaxed transition-opacity duration-300 ${
                      isHovered ? 'opacity-100' : 'opacity-70'
                    }`}
                  >
                    {item.desc[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. STATS / NUMBERS SECTION (Large, beautifully organized, pleasant to the eye) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-16 sm:mt-20 pt-12 border-t border-white/15">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center sm:items-start text-center sm:text-start p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <span className="text-4xl sm:text-6xl font-black text-[#F1FF39] tracking-tight leading-none mb-3">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#A6CDE8]">
                {stat.label[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
