import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { experienceService } from '../services/experienceService';
import { Button } from '../components/ui/Button';
import {
    MapPin,
    Star,
    Users,
    Ruler,
    Compass,
    ShieldCheck,
    Check,
    Anchor,
    ArrowRight,
    ArrowLeft,
    Share2,
    Calendar,
    Clock,
    Sparkles
} from 'lucide-react';

export const ExperienceDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t, lang, dir } = useLanguage();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    const [experience, setExperience] = useState(null);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [relatedExperiences, setRelatedExperiences] = useState([]);

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchExp = async () => {
            setLoading(true);
            const data = await experienceService.getById(id);
            if (data) {
                setExperience(data);
                setSelectedImageIndex(0);
                const related = await experienceService.getByCategory(data.category);
                setRelatedExperiences(related.filter(r => r.id !== data.id).slice(0, 3));
            }
            setLoading(false);
        };

        fetchExp();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex items-center justify-center text-slate-500 font-bold">
                {t('common.loading')}
            </div>
        );
    }

    if (!experience) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-2xl font-black text-slate-800 mb-3">
                    {lang === 'ar' ? 'التجربة غير موجودة أو تم نقلها' : 'Experience Not Found'}
                </h2>
                <Button to="/experiences" variant="primary">
                    {t('common.backToHome')}
                </Button>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-on-dark)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Breadcrumb & Navigation */}
                <div className="flex items-center justify-between py-4 text-xs sm:text-sm text-slate-500 mb-4 border-b border-slate-200/60">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="hover:text-[#093b77] transition-colors">{t('nav.home')}</Link>
                        <span>/</span>
                        <Link to="/experiences" className="hover:text-[#093b77] transition-colors">{t('nav.experiences')}</Link>
                        <span>/</span>
                        <span className="text-slate-800 font-bold truncate max-w-xs">{experience.title[lang]}</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            if (navigator.share) {
                                navigator.share({ title: experience.title[lang], url: window.location.href });
                            } else {
                                navigator.clipboard.writeText(window.location.href);
                                alert(lang === 'ar' ? 'تم نسخ الرابط' : 'Link copied to clipboard');
                            }
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#093b77] cursor-pointer"
                    >
                        <Share2 className="w-4 h-4" />
                        <span className="hidden sm:inline">{t('common.share')}</span>
                    </button>
                </div>

                {/* Top Header Information */}
                <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            {experience.badge && (
                                <span className="px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange border border-brand-orange/20 text-xs font-bold">
                                    {experience.badge[lang]}
                                </span>
                            )}
                            <span className="flex items-center gap-1 text-xs font-semibold text-slate-600">
                                <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                                <span className="capitalize">{experience.destination}</span>
                            </span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                            {experience.title[lang]}
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl font-bold text-sm">
                            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                            <span>{experience.rating}</span>
                            <span className="text-xs text-amber-700 font-normal">({experience.reviewCount} {lang === 'ar' ? 'تقييم' : 'reviews'})</span>
                        </div>
                    </div>
                </div>

                {/* Image Gallery Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-10">
                    {/* Main Large Image */}
                    <div className="lg:col-span-8 h-80 sm:h-[460px] rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900">
                        <img
                            src={experience.images[selectedImageIndex] || experience.images[0]}
                            alt={experience.title[lang]}
                            className="w-full h-full object-cover object-center transition-all duration-300"
                        />
                    </div>

                    {/* Thumbnails on the side */}
                    <div className="lg:col-span-4 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto">
                        {experience.images.map((img, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setSelectedImageIndex(idx)}
                                className={`relative h-24 lg:h-36 flex-1 lg:flex-none rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${selectedImageIndex === idx ? 'border-brand-orange shadow-md scale-[1.02]' : 'border-transparent opacity-70 hover:opacity-100'
                                    }`}
                            >
                                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Layout: Details + Sticky Booking Card */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                    {/* Left Column: Details & Specs */}
                    <div className="lg:col-span-8 space-y-10">

                        {/* Quick Specs Cards */}
                        {experience.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
                                <div className="p-3 text-center">
                                    <Users className="w-5 h-5 text-[#093b77] mx-auto mb-1" />
                                    <span className="text-xs text-slate-400 block">{t('common.guests')}</span>
                                    <span className="text-base font-extrabold text-slate-800">{experience.capacity} {t('common.guests')}</span>
                                </div>
                                <div className="p-3 text-center border-s border-slate-100">
                                    <Ruler className="w-5 h-5 text-brand-orange mx-auto mb-1" />
                                    <span className="text-xs text-slate-400 block">{t('fleet.capacity')}</span>
                                    <span className="text-base font-extrabold text-slate-800">{experience.length} {t('common.length')}</span>
                                </div>
                                <div className="p-3 text-center border-s border-slate-100">
                                    <Compass className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                                    <span className="text-xs text-slate-400 block">{t('common.cabins')}</span>
                                    <span className="text-base font-extrabold text-slate-800">{experience.cabins}</span>
                                </div>
                                <div className="p-3 text-center border-s border-slate-100">
                                    <ShieldCheck className="w-5 h-5 text-sky-600 mx-auto mb-1" />
                                    <span className="text-xs text-slate-400 block">{t('common.captain')}</span>
                                    <span className="text-base font-extrabold text-slate-800">{experience.crew} {lang === 'ar' ? 'أفراد طاقم' : 'Crew Members'}</span>
                                </div>
                            </div>
                        )}

                        {/* Description Narrative */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
                            <h3 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                                {lang === 'ar' ? 'نبذة عن التجربة' : 'About This Experience'}
                            </h3>
                            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                                {experience.description[lang]}
                            </p>
                        </div>

                        {/* Amenities Grid */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
                            <h3 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                                {lang === 'ar' ? 'التجهيزات والمرافق المتاحة' : 'Amenities & Features'}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                {experience.amenities[lang].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                        <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                                            <Check className="w-3.5 h-3.5" />
                                        </div>
                                        <span className="text-sm font-semibold text-slate-800">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Inclusions */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
                            <h3 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                                {lang === 'ar' ? 'ما يشمله الحجز' : 'What is Included'}
                            </h3>
                            <div className="space-y-2.5 pt-2">
                                {experience.included[lang].map((inc, idx) => (
                                    <div key={idx} className="flex items-center gap-3 text-sm text-slate-700">
                                        <Check className="w-4 h-4 text-[#093b77] shrink-0" />
                                        <span>{inc}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Trust and Safety Guarantee */}
                        <div className="p-6 rounded-2xl bg-blue-50/60 border border-blue-200/80 flex items-start gap-4">
                            <ShieldCheck className="w-8 h-8 text-[#093b77] shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-bold text-[#093b77] text-base mb-1">
                                    {lang === 'ar' ? 'ضمان دَفّة للأمان والتحقق' : 'DAFFA Safety & Captain Verification'}
                                </h4>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    {lang === 'ar'
                                        ? 'هذا المركب خاضع للمراجعة اليدوية من قبل فريق دَفّة للسلامة البحرية، والقبطان يحمل رخصة ملاحية سارية مع وجود سترات نجاة ومعدات إسعاف أولية كاملة.'
                                        : 'This vessel is manually vetted by the DAFFA maritime safety team. The skipper holds active marine certification with certified life vests and first-aid kits onboard.'}
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Sticky Booking Request Card */}
                    <div className="lg:col-span-4 lg:sticky lg:top-24">
                        <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl border border-slate-200 space-y-6">

                            {/* Price display */}
                            <div>
                                <span className="text-xs text-slate-400 block font-medium">
                                    {t('fleet.startingFrom')}
                                </span>
                                <div className="text-[#093b77] font-black text-3xl">
                                    {experience.price.toLocaleString()} {t('common.currency')}
                                    <span className="text-sm font-normal text-slate-500 ms-1">
                                        / {t(`common.${experience.priceUnit}`)}
                                    </span>
                                </div>
                            </div>

                            {/* Informational Callout */}
                            <div className="p-3.5 bg-amber-50/70 border border-amber-200/60 rounded-xl text-xs text-amber-800 leading-relaxed">
                                <span className="font-bold block mb-1">
                                    {lang === 'ar' ? 'طلب حجز مرن وبدون دفع فوري' : 'Flexible Request, No Advance Charge'}
                                </span>
                                {lang === 'ar'
                                    ? 'طلبك يتم إرساله لمراجعة التوافر، وسيتواصل معك منسق الرحلة خلال ساعتين لتأكيد الموعد.'
                                    : 'Your request is submitted to verify fleet availability. Our trip coordinator will contact you within 2 hours.'}
                            </div>

                            {/* Primary Request Booking CTA */}
                            <Button
                                to={`/booking/${experience.id}`}
                                variant="orange"
                                size="lg"
                                icon={Anchor}
                                className="w-full text-base py-3.5 shadow-md hover:shadow-lg"
                            >
                                {t('common.bookTrip')}
                            </Button>

                            <div className="pt-2 text-center text-xs text-slate-400">
                                {lang === 'ar' ? 'إلغاء مجاني حتى 24 ساعة قبل الرحلة' : 'Free cancellation up to 24h before trip'}
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};
