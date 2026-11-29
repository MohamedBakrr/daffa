import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../i18n/LanguageContext';
import {
    ShieldCheck,
    Anchor,
    Compass,
    Users,
    Award,
    ArrowRight,
    ArrowLeft,
    CheckCircle2,
    Ship,
    Star
} from 'lucide-react';
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { MEDIA } from '../../config/media';

gsap.registerPlugin(ScrollTrigger);

// Custom GSAP-powered Counter with precision ScrollTrigger & Tabular Numerals
const GsapCounter = ({ target, decimals = 0, suffix = '', duration = 2.2 }) => {
    const countRef = useRef(null);

    useEffect(() => {
        const el = countRef.current;
        if (!el) return;

        if (
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            const valStr = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString('en-US');
            el.textContent = `${valStr}${suffix}`;
            return;
        }

        const proxy = { val: 0 };

        const tween = gsap.to(proxy, {
            val: target,
            duration,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true
            },
            onUpdate: () => {
                if (!el) return;
                const formatted =
                    decimals > 0
                        ? proxy.val.toFixed(decimals)
                        : Math.floor(proxy.val).toLocaleString('en-US');
                el.textContent = `${formatted}${suffix}`;
            }
        });

        return () => {
            tween.kill();
            if (tween.scrollTrigger) {
                tween.scrollTrigger.kill();
            }
        };
    }, [target, decimals, suffix, duration]);

    const initialVal = decimals > 0 ? '0.0' : '0';

    return (
        <span ref={countRef} className="tabular-nums font-black select-none">
            {initialVal}{suffix}
        </span>
    );
};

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
            image: "https://res.cloudinary.com/opnul5cj/image/upload/v1795893912/bixrelqhlctegmpacaa7.webp",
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
            image: "https://res.cloudinary.com/opnul5cj/image/upload/v1795893933/zvqygsnvsyokxzszutzs.webp",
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
            image: "https://res.cloudinary.com/opnul5cj/image/upload/v1795893954/z0jtsqsm2bx9an9enc5a.webp",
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
            image: "https://res.cloudinary.com/opnul5cj/image/upload/v1795893975/wscfdasrud4cxawt5sqh.webp",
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
            image: "https://res.cloudinary.com/opnul5cj/image/upload/v1795893997/h5o56icmkl2nxruanyu2.jpg",
            icon: Anchor
        }
    ];

    const stats = [
        {
            badge: '01',
            target: 150,
            suffix: '+',
            decimals: 0,
            icon: Ship,
            label: { ar: 'مركب ويخت معتمد', en: 'Verified Vessels' },
            sublabel: {
                ar: 'أسطول فاخر مفحوص دورياً بأعلى معايير السلامة',
                en: 'Curated luxury fleet inspected to the highest marine standards'
            }
        },
        {
            badge: '02',
            target: 100,
            suffix: '%',
            decimals: 0,
            icon: ShieldCheck,
            label: { ar: 'ربابنة محليون مرخصون', en: 'Licensed Captains' },
            sublabel: {
                ar: 'قادة محترفون يحملون تراخيص ملاحية رسمية موثقة',
                en: 'Expert local skippers with certified commercial licenses'
            }
        },
        {
            badge: '03',
            target: 2.5,
            suffix: 'k+',
            decimals: 1,
            icon: Compass,
            label: { ar: 'ساعة إبحار ناجحة', en: 'Sailing Hours' },
            sublabel: {
                ar: 'رحلات استكشافية آمنة وموثوقة عبر النيل والبحر الأحمر',
                en: 'Logged sailing expeditions across the Nile and Red Sea'
            }
        },
        {
            badge: '04',
            target: 4.9,
            suffix: '★',
            decimals: 1,
            icon: Star,
            label: { ar: 'متوسط تقييم المسافرين', en: 'Guest Rating' },
            sublabel: {
                ar: 'مبني على مئات المراجعات الحقيقية بتجارب استثنائية',
                en: 'Based on verified guest reviews and exceptional voyages'
            }
        }
    ];

    return (
        <section
            id="why-choose-us"
            className="relative py-14 sm:py-20 flex flex-col justify-center overflow-hidden text-[var(--text-primary)] bg-[var(--bg-page)] transition-colors duration-500"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
                    <div className="max-w-2xl">
                        <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#005A9C] dark:text-[#F1FF39] uppercase mb-2">
                            {lang === 'ar' ? 'لماذا دَفّة' : 'WHY CHOOSING US'}
                        </p>
                        <h2 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] tracking-tight">
                            {lang === 'ar' ? 'لماذا تختار الإبحار معنا؟' : 'Why Choose DAFFA'}
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 font-medium">
                            {lang === 'ar'
                                ? 'نكتشف روح المياه المصرية عبر تجارب آمنة، موثوقة، وقادة محليين حقيقيين.'
                                : "Discover the soul of Egypt's waters with authentic captains and trusted service."}
                        </p>
                    </div>

                    <LuxuryButton
                        to="/booking"
                        variant="volt"
                        size="md"
                        className="self-start md:self-end"
                    >
                        {lang === 'ar' ? 'احجز معنا الآن' : 'Book with us'}
                    </LuxuryButton>
                </div>

                {/* 1. INTERACTIVE IMAGE-FILL PANELS (daffa.pro style) */}
                <div
                    className="
                        relative rounded-3xl overflow-hidden
                        min-h-[520px] sm:min-h-[560px]
                        lg:min-h-[580px] xl:min-h-[620px]
                        border border-[var(--border-default)]
                        flex flex-col lg:flex-row
                        shadow-lg
                    "
                >
                    {/* Active Background Image Fill — Full Brightness, No Darkening */}
                    <div className="absolute inset-0 pointer-events-none">
                        <img
                            src={reasons[hoveredIndex]?.image}
                            alt={reasons[hoveredIndex]?.title[lang]}
                            className="
            w-full h-full
            object-cover object-center
            opacity-100
            scale-[1.02]
            transition-all duration-1000
        "
                        />

                        {/* Light bottom gradient only behind text for readability */}
                        <div className="
        absolute inset-x-0 bottom-0 h-1/2
        bg-gradient-to-t
        from-black/50
        via-black/15
        to-transparent
    " />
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
                                className={`relative z-10 flex-1 p-6 sm:p-8 flex flex-col justify-between cursor-pointer border-b lg:border-b-0 lg:border-r rtl:lg:border-l rtl:lg:border-r-0 border-white/20 transition-all duration-500 ${isHovered
                                    ? 'bg-white/10 backdrop-blur-[3px] ring-1 ring-[#F1FF39]/40'
                                    : 'hover:bg-white/5'
                                    }`}
                            >
                                {/* Number & Icon */}
                                <div className="flex items-center justify-between mb-8">
                                    <span
                                        className={`font-mono text-2xl sm:text-3xl font-black transition-colors ${isHovered ? 'text-[#F1FF39]' : 'text-white/40'
                                            }`}
                                    >
                                        {item.num}
                                    </span>
                                    <div
                                        className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${isHovered ? 'bg-[#F1FF39] text-[#0B192C]' : 'bg-white/10 text-white'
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
                                        className={`text-xs sm:text-sm text-[#A6CDE8] leading-relaxed transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-70'
                                            }`}
                                    >
                                        {item.desc[lang]}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* 2. STATS / NUMBERS EDITORIAL SECTION (Clean, Architectural, No Cards, No Glow) */}
                <div className="mt-14 sm:mt-18 pt-10 sm:pt-14 border-t border-[var(--border-default)]">
                    {/* Eyebrow and Headline for the Stats Monument */}
                    <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
                        <p className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#005A9C] dark:text-[#F1FF39] uppercase mb-3">
                            {lang === 'ar' ? 'أرقام تتحدث عن جودتنا' : 'PROVEN TRACK RECORD'}
                        </p>
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[var(--text-primary)] tracking-tight">
                            {lang === 'ar' ? 'رحلات استثنائية مدعومة بالأرقام' : 'Exceptional Journeys in Numbers'}
                        </h3>
                    </div>

                    {/* Architectural Editorial Grid with Vertical Hairlines */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8 lg:gap-0">
                        {stats.map((stat, i) => (
                            <div
                                key={i}
                                className={`flex flex-col justify-between ${i !== 0 ? 'lg:border-s lg:border-[var(--border-default)] lg:ps-6 xl:ps-8' : 'lg:pe-6 xl:pe-8'
                                    } ${i === 1 || i === 3 ? 'sm:border-s sm:border-[var(--border-default)] sm:ps-6' : ''}`}
                            >
                                <div>
                                    {/* Editorial Metric Eyebrow */}
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="font-mono text-xs font-bold text-[var(--text-muted)] tracking-widest uppercase">
                                            {stat.badge}
                                        </span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#005A9C] dark:bg-[#F1FF39]" />
                                        <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                                            {lang === 'ar' ? 'معيار رسمي' : 'BENCHMARK'}
                                        </span>
                                    </div>

                                    {/* Giant Clean Flat Monumental Number (NO GLOW, NO SHADOW, NO OVERFLOW) */}
                                    <div className="font-black text-5xl sm:text-6xl lg:text-5xl xl:text-7xl 2xl:text-8xl text-[#005A9C] dark:text-[#F1FF39] tracking-tighter leading-none mb-4 whitespace-nowrap">
                                        <GsapCounter
                                            key={`${stat.target}-${lang}`}
                                            target={stat.target}
                                            decimals={stat.decimals || 0}
                                            suffix={stat.suffix}
                                        />
                                    </div>

                                    {/* Clean Authoritative Title */}
                                    <h4 className="text-lg sm:text-xl font-black text-[var(--text-primary)] mb-2 leading-snug">
                                        {stat.label[lang]}
                                    </h4>
                                </div>

                                {/* Refined Context Subtitle */}
                                <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-normal leading-relaxed mt-2 max-w-[260px]">
                                    {stat.sublabel[lang]}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
