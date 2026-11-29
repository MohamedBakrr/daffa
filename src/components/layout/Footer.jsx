import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import {
    Phone,
    Mail,
    MapPin,
    Smartphone,
    ArrowUp,
    Check,
    Send,
    Anchor
} from 'lucide-react';
// import whiteLogo from '../../assets/logo/SVG/White/mobileLogo_white.svg';
import { socialLinks } from '../../config/socialLinks';

export const Footer = () => {
    const { lang, dir } = useLanguage();
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const [appModal, setAppModal] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.includes('@')) {
            setSubscribed(true);
        }
    };

    const scrollToTop = () => {
        if (window.__lenis) {
            window.__lenis.scrollTo(0, { duration: 1.4 });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const servicesList = [
        { label: { ar: 'المراكب واليخوت الخاصة', en: 'Private Boats' }, path: '/experiences?category=private-boats' },
        { label: { ar: 'الرياضات والأنشطة المائية', en: 'Water Sports' }, path: '/experiences?category=water-sports' },
        { label: { ar: 'الرحلات العائلية الهادئة', en: 'Family Activities' }, path: '/experiences?category=family' },
        { label: { ar: 'المناسبات والاحتفالات الخاصة', en: 'Special Occasions' }, path: '/experiences?category=special-occasions' },
        { label: { ar: 'رحلات صيد الأسماك', en: 'Fishing Trips' }, path: '/experiences?category=fishing' },
        { label: { ar: 'الرحلات السياحية والتراثية', en: 'Travel Boat' }, path: '/experiences?category=travel-boats' },
        { label: { ar: 'الدهبيات النيلية الفاخرة', en: 'Dahabiya Cruises' }, path: '/experiences?category=dahabiya' },
    ];

    const quickLinks = [
        { label: { ar: 'الرئيسية', en: 'Home' }, path: '/' },
        { label: { ar: 'الخدمات', en: 'Services' }, path: '/#services' },
        { label: { ar: 'من نحن', en: 'About us' }, path: '/about' },
        { label: { ar: 'الأسطول', en: 'Fleet' }, path: '/#fleet' },
        { label: { ar: 'الوجهات', en: 'Destinations' }, path: '/#destinations' },
        { label: { ar: 'الأسئلة الشائعة', en: 'FAQs' }, path: '/faq' },
    ];

    return (
        <footer className="relative bg-[#005A9C] text-white pt-24 pb-0 overflow-hidden border-t border-white/10 select-none">
            {/* Background Architectural Ambient Light */}
            {/* <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#005A9C]/20 rounded-full blur-3xl pointer-events-none" /> */}

            <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full">
                {/* Main Footer Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/15">
                    {/* Column 1: Brand & About */}
                    <div className="space-y-6">
                        <Link to="/" onClick={scrollToTop} className="inline-block" aria-label="DAFFA">
                            <img
                                src="https://res.cloudinary.com/opnul5cj/image/upload/v1795988463/ioztkfxbqjdh4jplpgtt.svg"
                                alt="DAFFA"
                                className="h-14 sm:h-16 w-auto object-contain filter drop-shadow-md"
                            />
                        </Link>
                        <p className="text-xs sm:text-sm text-[#A6CDE8] leading-relaxed max-w-sm font-medium">
                            {lang === 'ar'
                                ? 'دَفّة هي بوابتك الرقمية الأولى لتأجير المراكب واليخوت عبر النيل في مصر. نجمع بين أصالة القادة المحليين وسهولة التكنولوجيا.'
                                : "DAFFA is Egypt's premier digital gateway to effortless boat and yacht rentals across the Nile, combining authentic skippers with seamless modern technology."}
                        </p>
                        <div className="text-xs font-mono font-bold text-[#F1FF39] tracking-wider uppercase flex items-center gap-2">
                            <Anchor className="w-3.5 h-3.5" />
                            <span>{lang === 'ar' ? 'مهما كانت الموجة، فهي "دفة".' : "WHATEVER THE WAVE, IT'S DAFFA."}</span>
                        </div>

                        {/* Social Media */}
                        <div className="pt-2">
                            <p className="text-xs text-[#A6CDE8] font-bold mb-3">
                                {lang === 'ar' ? 'تابعنا على' : 'FOLLOW US'}
                            </p>

                            <div className="flex items-center gap-2.5 flex-wrap">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.id}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`DAFFA on ${social.name}`}
                                        title={social.name}
                                        className="w-10 h-10 rounded-xl
        border border-white/15 bg-white/5
        flex items-center justify-center text-white
        hover:bg-[#F1FF39] hover:text-[#102D55]
        hover:border-[#F1FF39] hover:-translate-y-1
        hover:shadow-lg transition-all duration-300"
                                    >
                                        <social.Icon className="w-5 h-5" strokeWidth={2} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Daffa Services */}
                    <div>
                        <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider mb-6 pb-2 border-b border-white/10">
                            {lang === 'ar' ? 'خدمات دَفّة' : 'DAFFA Services'}
                        </h3>
                        <ul className="space-y-3">
                            {servicesList.map((item, i) => (
                                <li key={i}>
                                    <Link
                                        to={item.path}
                                        className="text-xs sm:text-sm text-[#A6CDE8] hover:text-[#F1FF39] transition-colors font-medium flex items-center gap-1.5"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-[#F1FF39]/60" />
                                        <span>{item.label[lang]}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Quick Navigation */}
                    <div>
                        <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider mb-6 pb-2 border-b border-white/10">
                            {lang === 'ar' ? 'روابط سريعة' : 'Quick Navigation'}
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((item, i) => (
                                <li key={i}>
                                    <a
                                        href={item.path}
                                        className="text-xs sm:text-sm text-[#A6CDE8] hover:text-[#F1FF39] transition-colors font-medium flex items-center gap-1.5"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-[#A6CDE8]/60" />
                                        <span>{item.label[lang]}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <button
                            type="button"
                            onClick={scrollToTop}
                            className="mt-6 inline-flex items-center gap-2 text-xs font-black text-[#F1FF39] hover:text-white transition-colors cursor-pointer"
                        >
                            <ArrowUp className="w-4 h-4" />
                            <span>{lang === 'ar' ? 'الرجوع للأعلى' : 'Back to Top'}</span>
                        </button>
                    </div>

                    {/* Column 4: Newsletter & Contact */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider mb-2">
                                {lang === 'ar' ? 'النشرة البريدية' : 'Email Newsletter'}
                            </h3>
                            <p className="text-xs text-[#A6CDE8] mb-4">
                                {lang === 'ar'
                                    ? 'اشترك ليصلك جديد المراكب والمسارات البحرية المميزة.'
                                    : 'Subscribe for regular updates on new vessels and bespoke routes.'}
                            </p>

                            {subscribed ? (
                                <div className="p-3 rounded-2xl bg-[#F1FF39] text-[#0B192C] font-black text-xs flex items-center gap-2">
                                    <Check className="w-4 h-4" />
                                    <span>{lang === 'ar' ? 'تم الاشتراك بنجاح! شكراً لك' : 'Subscribed successfully!'}</span>
                                </div>
                            ) : (
                                <form onSubmit={handleSubscribe} className="flex gap-2">
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder={lang === 'ar' ? 'بريدك الإلكتروني' : 'you@email.com'}
                                        className="flex-1 bg-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-white/40 border border-white/20 outline-none focus:border-[#F1FF39]"
                                    />
                                    <button
                                        type="submit"
                                        className="px-5 py-2.5 rounded-full bg-[#F1FF39] text-[#0B192C] font-black text-xs hover:bg-white transition-colors"
                                    >
                                        {lang === 'ar' ? 'انضم' : 'Join'}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Download App Button */}
                        <div>
                            <button
                                type="button"
                                onClick={() => setAppModal(!appModal)}
                                className="w-full py-3 px-4 rounded-full border border-white/30 hover:border-[#F1FF39] text-xs font-extrabold flex items-center justify-center gap-2 text-white hover:text-[#F1FF39] transition-all bg-white/5"
                            >
                                <Smartphone className="w-4 h-4" />
                                <span>{lang === 'ar' ? 'تحميل تطبيق دَفّة' : 'Download Mobile App'}</span>
                            </button>
                            {appModal && (
                                <p className="text-[11px] text-[#F1FF39] mt-2 text-center font-bold">
                                    {lang === 'ar' ? 'التطبيق قيد التطوير وقريباً على المتجر!' : 'App coming soon to stores!'}
                                </p>
                            )}
                        </div>

                        {/* Direct Contact Links */}
                        <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                            <a
                                href="tel:+201031416900"
                                className="flex items-center gap-2 text-[#A6CDE8] hover:text-[#F1FF39] transition-colors"
                            >
                                <Phone className="w-3.5 h-3.5 text-[#F1FF39]" />
                                <span dir="ltr">+20 10 31 41 6 900</span>
                            </a>
                            <a
                                href="mailto:info@daffa.pro"
                                className="flex items-center gap-2 text-[#A6CDE8] hover:text-[#F1FF39] transition-colors"
                            >
                                <Mail className="w-3.5 h-3.5 text-[#F1FF39]" />
                                <span>info@daffa.pro</span>
                            </a>
                            <p className="flex items-center gap-2 text-[#A6CDE8]">
                                <MapPin className="w-3.5 h-3.5 text-[#F1FF39]" />
                                <span>{lang === 'ar' ? 'أسوان - مصر' : 'Aswan - Egypt'}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright and Legal Row */}
                <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
                    <p>© 2025 Daffa - Boat rentals across Egypt. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link to="/contact" className="hover:text-white transition-colors">
                            {lang === 'ar' ? 'الخصوصية والشروط' : 'Privacy & Terms'}
                        </Link>
                        <Link to="/contact" className="hover:text-white transition-colors">
                            {lang === 'ar' ? 'مركز المساعدة' : 'Support Center'}
                        </Link>
                    </div>
                </div>
            </div>

            {/* 2. GIANT "DAFFA" WATERMARK TYPOGRAPHY (Half of it submerged below the bottom edge) */}
            <div className="relative w-full overflow-hidden flex justify-center items-end select-none pointer-events-none z-10">
                <div className="text-[34vw] md:text-[36vw] font-black tracking-tighter leading-[0.72] -mb-[8vw] text-white opacity-[0.14] uppercase text-center font-display">
                    DAFFA
                </div>
            </div>

            {/* 3. ANIMATED DYNAMIC WAVE BOTTOM EDGES (High-Energy Ocean Ripple) */}
            <div className="relative w-full h-16 sm:h-20 overflow-hidden pointer-events-none select-none z-20">
                <svg
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                    className="absolute bottom-0 w-[200%] h-full fill-[#07182c]/90 animate-[wave_9s_linear_infinite]"
                >
                    <path d="M0,0 C150,90 350,-40 500,50 C650,140 900,10 1200,60 L1200,120 L0,120 Z" />
                </svg>
                <svg
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                    className="absolute bottom-0 w-[200%] h-full fill-[#0a2140] opacity-70 animate-[wave_14s_linear_infinite_reverse]"
                >
                    <path d="M0,40 C200,-20 400,80 600,20 C800,-40 1000,70 1200,30 L1200,120 L0,120 Z" />
                </svg>
            </div>
        </footer>
    );
};
