import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { Globe, ArrowRight, ArrowLeft } from 'lucide-react';
import { LuxuryButton } from '../ui/LuxuryButton';
// import mainLogoBlue from '../../assets/logo/SVG/Blue/mainLogo.svg';
// import mainLogoWhite from '../../assets/logo/SVG/White/mainLogo_white.svg';
import { Info, ExternalLink } from 'lucide-react';
import { socialLinks } from '../../config/socialLinks';
import { ThemeSelector } from '../ui/ThemeSelector';

export const Navbar = () => {
    const { lang, dir, toggleLanguage, t } = useLanguage();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
    const [isSocialOpen, setIsSocialOpen] = useState(false);

    const bookingPath = location.pathname.startsWith('/experiences/')
        ? `/booking/${location.pathname.split('/').pop()}`
        : '/booking';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile drawer on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    // Close on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isMobileMenuOpen]);

    // Navigation Links leading to separate actual pages
    const navLinks = [
        { name: lang === 'ar' ? 'الرئيسية' : 'Home', path: '/' },
        { name: lang === 'ar' ? 'التجارب' : 'Experiences', path: '/experiences' },
        { name: lang === 'ar' ? 'الوجهات' : 'Destinations', path: '/destinations' },
        { name: lang === 'ar' ? 'من نحن' : 'About', path: '/about' },
        { name: lang === 'ar' ? 'اتصل بنا' : 'Contact', path: '/contact' },
    ];

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    // Hide the floating pill shape whenever mobile menu is open so it doesn't float over the overlay
    const showPill = isScrolled && !isMobileMenuOpen;

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-out ${showPill
                    ? 'py-3 sm:py-4 px-3 sm:px-8'
                    : 'py-0 px-0'
                    }`}
            >
                <nav
                    className={`relative flex items-center justify-between w-full transition-all duration-500 ease-out ${showPill
                        ? 'max-w-6xl xl:max-w-7xl h-[68px] sm:h-[84px] rounded-full px-4 sm:px-10 backdrop-blur-2xl bg-white/95 text-[#0B192C] shadow-[0_16px_50px_rgba(7,24,44,0.12)] border border-slate-200'
                        : isMobileMenuOpen
                            ? 'max-w-full h-[76px] sm:h-[92px] px-4 sm:px-6 lg:px-14 bg-transparent text-white border-none shadow-none'
                            : 'max-w-full h-[76px] sm:h-[92px] px-4 sm:px-6 lg:px-14 bg-white/95 backdrop-blur-md text-[#0B192C] border-b border-slate-200/80 shadow-sm'
                        }`}
                >
                    {/* SIDE 1: Navigation Links with Iconic GSAP Rolling Flip & Volt Yellow Hover Pill */}
                    <div className="hidden lg:flex items-center gap-1.5 xl:gap-2.5 flex-1 justify-start">
                        {navLinks.map((link) => {
                            const active = isActive(link.path);
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`group relative inline-flex items-center justify-center px-4 py-2 rounded-full text-xs xl:text-sm font-extrabold tracking-wide transition-all duration-300 select-none overflow-hidden ${active
                                        ? 'bg-[#F1FF39] text-[#0B192C] shadow-sm font-black'
                                        : 'text-[#0B192C]/80 hover:bg-[#F1FF39] hover:text-[#0B192C] hover:shadow-sm'
                                        }`}
                                >
                                    {/* GSAP-Style Rolling Flip Text Container */}
                                    <span className="relative block h-[1.3em] overflow-hidden leading-[1.3em]">
                                        {/* Layer 1: Normal text that rolls up out of view on hover */}
                                        <span
                                            className={`block transition-transform duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] ${active
                                                ? 'translate-y-0 text-[#0B192C]'
                                                : 'group-hover:-translate-y-full'
                                                }`}
                                        >
                                            {link.name}
                                        </span>

                                        {/* Layer 2: Duplicate text that rolls up into view from bottom on hover */}
                                        {!active && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-0 block transition-transform duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] translate-y-full group-hover:translate-y-0 text-[#0B192C] font-black"
                                            >
                                                {link.name}
                                            </span>
                                        )}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* CENTER: DAFFA Logo ONLY (Clean, clear, prominent, uncompromised by pill) */}
                    <div className="relative flex items-center justify-center shrink-0 mx-0 lg:mx-4">
                        <Link
                            to="/"
                            onClick={() => {
                                if (location.pathname === '/') {
                                    if (window.__lenis) {
                                        window.__lenis.scrollTo(0, { duration: 1.2 });
                                    } else {
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }
                                }
                            }}
                            className="relative z-10 flex items-center justify-center group"
                            aria-label="DAFFA Home"
                        >
                            <div
                                className={`transition-all duration-500 flex items-center justify-center ${showPill
                                    ? 'p-0.5 sm:p-1 hover:scale-105'
                                    : 'p-1 sm:p-1.5 hover:scale-105'
                                    }`}
                            >
                                <img
                                    src={isMobileMenuOpen ? "https://res.cloudinary.com/opnul5cj/image/upload/v1795988698/zvysht5lz2kigyb7dbzr.svg" : "https://res.cloudinary.com/opnul5cj/image/upload/v1795988658/z8pdak43voeycf1cw0we.svg"}
                                    alt="DAFFA"
                                    className={`w-auto object-contain transition-all duration-500 ${showPill
                                        ? 'h-11 sm:h-15 drop-shadow-[0_2px_8px_rgba(0,90,156,0.2)]'
                                        : 'h-12 sm:h-16 drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]'
                                        }`}
                                />
                            </div>
                        </Link>

                        {/* Emanating downward wave bulge under the logo when unscrolled */}
                        {/* <svg
                            viewBox="0 0 260 32"
                            className={`hidden lg:block absolute left-1/2 -translate-x-1/2 top-full w-[260px] h-[32px] transition-all duration-500 pointer-events-none fill-[#102D55]/85 ${isScrolled ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
                                }`}
                        >
                            <path d="M0 0C45 0 60 30 130 30S215 0 260 0Z" />
                        </svg> */}
                    </div>



                    {/* SIDE 2: Language Switcher Icon + Elegant Luxury CTA Button with Smooth Hover Arrow Reveal */}
                    <div className="hidden lg:flex items-center justify-end flex-1 gap-4">
                        {/* Social Media Dropdown */}
                        
{/* Social Media Dropdown */}
<div
    className="relative"
    onMouseEnter={() => setIsSocialOpen(true)}
    onMouseLeave={() => setIsSocialOpen(false)}
>
    {/* Trigger Button */}
    <button
        type="button"
        onClick={() => setIsSocialOpen(prev => !prev)}
        aria-label="DAFFA social media"
        aria-expanded={isSocialOpen}
        className={`relative w-10 h-10 rounded-full flex items-center justify-center
        transition-all duration-300 active:scale-95
        ${isSocialOpen
            ? 'bg-[#005A9C] text-white border-[#005A9C] shadow-lg shadow-[#005A9C]/25'
            : 'bg-[#005A9C]/10 text-[#005A9C] hover:bg-[#005A9C] hover:text-white border-[#005A9C]/20'
        } border`}
    >
        <Info className="w-[18px] h-[18px] transition-transform duration-300" />
        
        {/* Active Indicator */}
        <span
            className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full
            bg-[#F1FF39] border-2 border-white dark:border-[#0B192C]
            transition-all duration-300
            ${isSocialOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
        />
    </button>

    {/* Dropdown */}
    <div
        className={`absolute top-full pt-3 w-[320px] z-50
        ${dir === 'rtl' ? 'left-0' : 'right-0'}
        transition-all duration-300 origin-top
        ${isSocialOpen
            ? 'opacity-100 visible translate-y-0 scale-100'
            : 'opacity-0 invisible -translate-y-3 scale-[0.97] pointer-events-none'
        }`}
    >
        <div className="relative overflow-hidden rounded-[24px]
            bg-white dark:bg-[#0B2035]
            border border-[#D6E7F5] dark:border-white/[0.09]
            shadow-[0_24px_70px_rgba(7,24,44,0.20)]
            dark:shadow-[0_24px_70px_rgba(0,0,0,0.45)]">

            {/* Decorative Background */}
            <div className="absolute -top-16 -right-12 w-40 h-40
                rounded-full bg-[#2E8BFF]/10 dark:bg-[#2E8BFF]/[0.12]
                blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="relative p-5 overflow-hidden
                bg-gradient-to-br from-[#075B91] via-[#064777] to-[#0B192C]">

                <div className="absolute -right-5 -bottom-10
                    text-[90px] font-black leading-none
                    text-white/[0.045] select-none pointer-events-none">
                    D
                </div>

                <div className="relative flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F1FF39]" />
                            <span className="text-[#F1FF39] text-[9px]
                                tracking-[0.25em] font-black">
                                STAY CONNECTED
                            </span>
                        </div>

                        <h3 className="text-white text-lg font-black">
                            {lang === 'ar' ? 'تابع دَفّة' : 'Follow DAFFA'}
                        </h3>

                        <p className="text-white/65 text-[11px] mt-1">
                            {lang === 'ar'
                                ? 'كن جزءًا من مجتمعنا واكتشف المزيد'
                                : 'Be part of our community and explore more'}
                        </p>
                    </div>

                    <div className="w-11 h-11 rounded-2xl
                        bg-white/10 border border-white/15
                        flex items-center justify-center backdrop-blur-md">
                        <Info className="w-5 h-5 text-[#F1FF39]" />
                    </div>
                </div>
            </div>

            {/* Social Links */}
            <div className="relative p-3 space-y-1.5">
                {socialLinks.map((social, index) => (
                    <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsSocialOpen(false)}
                        className="group flex items-center gap-3 p-3
                            rounded-2xl
                            hover:bg-[#F2F8FD]
                            dark:hover:bg-[#142F49]
                            transition-all duration-300"
                        style={{
                            transitionDelay: isSocialOpen
                                ? `${index * 35}ms`
                                : '0ms'
                        }}
                    >
                        {/* Platform Icon */}
                        <div className="w-11 h-11 shrink-0 rounded-xl
                            bg-[#005A9C] text-white
                            flex items-center justify-center
                            shadow-md shadow-[#005A9C]/15
                            group-hover:bg-[#2E8BFF]
                            group-hover:scale-105 group-hover:-rotate-3
                            transition-all duration-300">
                            <social.Icon
                                className="w-5 h-5"
                                strokeWidth={2}
                            />
                        </div>

                        {/* Platform Info */}
                        <div className="flex-1 min-w-0">
                            <span className="block text-sm font-extrabold
                                text-[#102D55] dark:text-[#EAF4FF]
                                group-hover:text-[#005A9C]
                                dark:group-hover:text-[#65B7FF]
                                transition-colors">
                                {social.name}
                            </span>

                            <span className="block text-[11px] mt-1
                                text-[#7892AA] dark:text-[#91A9C0]
                                truncate">
                                {social.handle}
                            </span>
                        </div>

                        {/* External Link */}
                        <ExternalLink
                            className="w-4 h-4 shrink-0
                                text-[#A6BBD0] dark:text-[#607D99]
                                group-hover:text-[#005A9C]
                                dark:group-hover:text-[#65B7FF]
                                group-hover:translate-x-0.5
                                transition-all duration-300"
                        />
                    </a>
                ))}
            </div>

            {/* Footer */}
            <div className="mx-4 mb-4 pt-3
                border-t border-[#E7EFF6]
                dark:border-white/[0.08]
                flex items-center justify-between">

                <span className="text-[9px] font-bold tracking-[0.15em]
                    text-[#7892AA] dark:text-[#829BB3]">
                    DAFFA COMMUNITY
                </span>

                <span className="text-[9px] font-black tracking-wide
                    text-[#005A9C] dark:text-[#65B7FF]">
                    IF IT'S ON WATER, IT'S ON DAFFA.
                </span>
            </div>
        </div>
    </div>
</div>

                        {/* Theme Toggle */}
                        <ThemeSelector isScrolled={showPill} />
                        {/* Language Switcher - Icon ONLY */}
                        <button
                            type="button"
                            onClick={toggleLanguage}
                            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-sm cursor-pointer bg-[#005a9c]/10 text-[#005a9c] hover:bg-[#005a9c] hover:text-white border border-[#005a9c]/20"
                            title={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
                            aria-label={lang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
                        >
                            <Globe className="w-4.5 h-4.5 transition-transform duration-500 hover:rotate-45" />
                        </button>

                        {/* Luxury Rounded CTA Button with Calm Reserved Side Arrow Reveal on Hover */}
                        <LuxuryButton
                            to={bookingPath}
                            variant="navy"
                            size="md"
                        >
                            {lang === 'ar' ? 'احجز الآن' : 'Book Now'}
                        </LuxuryButton>
                    </div>

                    {/* MOBILE CONTROLS: Theme Toggle + Language Icon + CTA + Animated Hamburger Toggle */}
                    <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
                        <ThemeSelector isScrolled={showPill} tone={isMobileMenuOpen ? 'dark' : 'light'} />

                        <button
                            type="button"
                            onClick={toggleLanguage}
                            className={`w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isMobileMenuOpen
                                ? 'bg-white/10 text-white border border-white/20'
                                : 'bg-[#005a9c]/10 text-[#005a9c] border border-[#005a9c]/20'
                                }`}
                            aria-label="Language switch"
                        >
                            <Globe className="w-4 h-4" />
                        </button>

                        {/* Mobile Compact CTA */}
                        <Link
                            to={bookingPath}
                            className="px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-black shrink-0 transition-transform active:scale-95 bg-[#005A9C] text-white hover:bg-[#004273]"
                        >
                            {lang === 'ar' ? 'حجز' : 'Book'}
                        </Link>

                        {/* Hamburger to X Button */}
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="relative w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5 shrink-0 focus:outline-none z-50 cursor-pointer"
                            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isMobileMenuOpen}
                        >
                            <span
                                className={`block h-0.5 w-5 rounded-full transition-all duration-500 ease-in-out ${isMobileMenuOpen
                                    ? 'rotate-45 translate-y-2 bg-white'
                                    : 'bg-[#0B192C]'
                                    }`}
                            />
                            <span
                                className={`block h-0.5 w-5 rounded-full transition-all duration-300 ease-in-out ${isMobileMenuOpen
                                    ? 'opacity-0 translate-x-2'
                                    : 'bg-[#0B192C]'
                                    }`}
                            />
                            <span
                                className={`block h-0.5 w-5 rounded-full transition-all duration-500 ease-in-out ${isMobileMenuOpen
                                    ? '-rotate-45 -translate-y-2 bg-white'
                                    : 'bg-[#0B192C]'
                                    }`}
                            />
                        </button>
                    </div>
                </nav>

                {/* Theme Selector (always visible on desktop, hidden on mobile)
                <div className="hidden lg:flex items-center gap-3">
                    <ThemeSelector />
                </div> */}
            </header>

            {/* FULL-PAGE MOBILE OVERLAY MENU WITH STAGGERED ENTRANCE */}
            <div
                className={`fixed inset-0 z-40 bg-[#102D55] text-white flex flex-col justify-between px-8 py-20 transition-all duration-700 ease-in-out lg:hidden ${isMobileMenuOpen
                    ? 'opacity-100 pointer-events-auto'
                    : 'opacity-0 pointer-events-none'
                    }`}
                style={{
                    clipPath: isMobileMenuOpen
                        ? 'circle(150% at calc(100% - 40px) 40px)'
                        : 'circle(0% at calc(100% - 40px) 40px)',
                    transition: 'clip-path 0.75s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.4s ease',
                }}
            >
                {/* Background decorative watermark */}
                <div className="absolute right-0 bottom-0 text-[35vw] font-black opacity-[0.03] select-none pointer-events-none leading-none">
                    DAFFA
                </div>

                {/* Nav Links List centered in the middle of the screen with Flip and Fill */}
                <div className="flex flex-col items-center justify-center text-center gap-4 sm:gap-5 my-auto pt-4">
                    {navLinks.map((link, idx) => {
                        const active = isActive(link.path);
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                style={{
                                    transitionDelay: `${isMobileMenuOpen ? 120 + idx * 60 : 0}ms`,
                                }}
                                className={`group relative inline-flex items-center justify-center px-7 py-2.5 sm:px-9 sm:py-3 rounded-full text-2xl sm:text-3xl font-black tracking-wide transition-all duration-400 select-none overflow-hidden active:scale-95 ${isMobileMenuOpen
                                    ? 'translate-y-0 opacity-100'
                                    : 'translate-y-8 opacity-0'
                                    } ${active
                                        ? 'bg-[#F1FF39] text-[#0B192C] shadow-lg font-black'
                                        : 'text-white hover:bg-[#F1FF39] hover:text-[#0B192C] hover:shadow-lg'
                                    }`}
                            >
                                {/* GSAP-Style Rolling Flip Text Container */}
                                <span className="relative block h-[1.3em] overflow-hidden leading-[1.3em]">
                                    {/* Layer 1: Normal text rolling up on hover/tap */}
                                    <span
                                        className={`block transition-transform duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] ${active
                                            ? 'translate-y-0 text-[#0B192C]'
                                            : 'group-hover:-translate-y-full group-active:-translate-y-full'
                                            }`}
                                    >
                                        {link.name}
                                    </span>

                                    {/* Layer 2: Duplicate text rolling up into view from bottom on hover/tap */}
                                    {!active && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-0 block transition-transform duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] translate-y-full group-hover:translate-y-0 group-active:translate-y-0 text-[#0B192C] font-black"
                                        >
                                            {link.name}
                                        </span>
                                    )}
                                </span>
                            </Link>
                        );
                    })}
                </div>
                <ThemeSelector isScrolled={false} tone="dark" />
                {/* Mobile Social Links */}
                <div className="flex justify-center gap-3 my-5">
                    {socialLinks.map((social) => (
                        <a
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            className="w-11 h-11 rounded-full border border-white/20
        bg-white/5 flex items-center justify-center text-white
        hover:bg-white hover:text-[#102D55]
        hover:-translate-y-1 transition-all duration-300"
                        >
                            <social.Icon className="w-5 h-5" strokeWidth={2} />
                        </a>
                    ))}
                </div>

                {/* Bottom Actions in Overlay */}
                <div className="border-t border-white/10 pt-6 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="flex items-center gap-2.5 text-sm font-bold text-[#A6CDE8] hover:text-[#F1FF39] transition-colors"
                    >
                        <Globe className="w-5 h-5" />
                        <span>{lang === 'ar' ? 'English Language' : 'اللغة العربية'}</span>
                    </button>

                    <LuxuryButton
                        to={bookingPath}
                        onClick={() => setIsMobileMenuOpen(false)}
                        variant="volt"
                        size="md"
                    >
                        {lang === 'ar' ? 'احجز الآن' : 'Book now'}
                    </LuxuryButton>
                </div>
            </div>
        </>
    );
};
