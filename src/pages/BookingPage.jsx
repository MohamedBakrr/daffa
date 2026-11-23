import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { experienceService } from '../services/experienceService';
import { bookingService } from '../services/bookingService';
import { Button } from '../components/ui/Button';
import {
    CheckCircle2,
    Clock,
    MapPin,
    Users,
    Calendar,
    ShieldCheck,
    ArrowRight,
    ArrowLeft,
    Anchor,
    FileText,
    AlertCircle
} from 'lucide-react';

export const BookingPage = () => {
    const { experienceId } = useParams();
    const navigate = useNavigate();
    const { t, lang, dir } = useLanguage();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    const [experience, setExperience] = useState(null);
    const [loading, setLoading] = useState(true);

    // Steps: 1 = Form, 2 = Review, 3 = Confirmation
    const [step, setStep] = useState(1);

    // Form State
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        preferredDate: '',
        guestsCount: 2,
        notes: ''
    });

    const [errors, setErrors] = useState({});
    const [submittedRequest, setSubmittedRequest] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchExp = async () => {
            setLoading(true);
            const data = await experienceService.getById(experienceId);
            if (data) {
                setExperience(data);
            }
            setLoading(false);
        };

        fetchExp();
    }, [experienceId]);

    const validateStep1 = () => {
        const newErrors = {};
        if (!formData.fullName.trim()) {
            newErrors.fullName = lang === 'ar' ? 'يرجى إدخال الاسم بالكامل' : 'Full name is required';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = lang === 'ar' ? 'يرجى إدخال رقم الهاتف أو الواتساب' : 'Phone number is required';
        } else if (formData.phone.trim().length < 8) {
            newErrors.phone = lang === 'ar' ? 'رقم الهاتف غير صالح' : 'Invalid phone number';
        }
        if (!formData.email.trim()) {
            newErrors.email = lang === 'ar' ? 'يرجى إدخال البريد الإلكتروني' : 'Email address is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = lang === 'ar' ? 'صيغة البريد الإلكتروني غير صحيحة' : 'Invalid email format';
        }
        if (!formData.preferredDate) {
            newErrors.preferredDate = lang === 'ar' ? 'يرجى تحديد تاريخ الرحلة' : 'Please select a date';
        } else {
            const selected = new Date(formData.preferredDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selected < today) {
                newErrors.preferredDate = lang === 'ar' ? 'لا يمكن اختيار تاريخ في الماضي' : 'Date cannot be in the past';
            }
        }
        if (!formData.guestsCount || formData.guestsCount < 1) {
            newErrors.guestsCount = lang === 'ar' ? 'عدد الضيوف غير صالح' : 'Guest count must be at least 1';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNextToReview = (e) => {
        e.preventDefault();
        if (validateStep1()) {
            setStep(2);
            window.scrollTo(0, 0);
        }
    };

    const handleFinalSubmit = async () => {
        setIsSubmitting(true);
        const newRequest = await bookingService.createRequest({
            experienceId: experience.id,
            experienceTitle: experience.title,
            destination: experience.destination,
            price: experience.price,
            priceUnit: experience.priceUnit,
            ...formData
        });

        setSubmittedRequest(newRequest);
        setIsSubmitting(false);
        setStep(3);
        window.scrollTo(0, 0);
    };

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
                    {lang === 'ar' ? 'التجربة غير موجودة' : 'Experience Not Found'}
                </h2>
                <Button to="/experiences" variant="primary">
                    {t('common.backToHome')}
                </Button>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-on-dark)]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Progress Stepper */}
                <div className="mb-10">
                    <div className="flex items-center justify-between max-w-xl mx-auto relative">
                        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-0.5 bg-slate-200 z-0" />

                        {/* Step 1 Indicator */}
                        <div className={`relative z-10 flex flex-col items-center ${step >= 1 ? 'text-[#093b77]' : 'text-slate-400'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= 1 ? 'bg-[#093b77] text-white shadow-md' : 'bg-slate-200 text-slate-500'
                                }`}>
                                1
                            </div>
                            <span className="text-xs font-bold mt-2 whitespace-nowrap">{t('booking.step1')}</span>
                        </div>

                        {/* Step 2 Indicator */}
                        <div className={`relative z-10 flex flex-col items-center ${step >= 2 ? 'text-[#093b77]' : 'text-slate-400'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? 'bg-[#093b77] text-white shadow-md' : 'bg-slate-200 text-slate-500'
                                }`}>
                                2
                            </div>
                            <span className="text-xs font-bold mt-2 whitespace-nowrap">{t('booking.step2')}</span>
                        </div>

                        {/* Step 3 Indicator */}
                        <div className={`relative z-10 flex flex-col items-center ${step >= 3 ? 'text-emerald-600' : 'text-slate-400'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= 3 ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'
                                }`}>
                                3
                            </div>
                            <span className="text-xs font-bold mt-2 whitespace-nowrap">{t('booking.step3')}</span>
                        </div>
                    </div>
                </div>

                {/* Selected Experience Card Summary */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs mb-8 flex items-center gap-4">
                    <img
                        src={experience.images[0]}
                        alt={experience.title[lang]}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold text-brand-orange uppercase tracking-wider block mb-0.5">
                            {experience.destination}
                        </span>
                        <h3 className="font-extrabold text-slate-900 text-base sm:text-lg truncate">
                            {experience.title[lang]}
                        </h3>
                        <div className="text-xs text-slate-500 mt-1">
                            {lang === 'ar' ? 'سعر الرحلة يبدأ من:' : 'Starting rate:'}{' '}
                            <span className="font-bold text-[#093b77]">
                                {experience.price.toLocaleString()} {t('common.currency')} / {t(`common.${experience.priceUnit}`)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* STEP 1: FORM */}
                {step === 1 && (
                    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 mb-1">{t('booking.title')}</h2>
                            <p className="text-xs sm:text-sm text-slate-500">{t('booking.subtitle')}</p>
                        </div>

                        <form onSubmit={handleNextToReview} className="space-y-5">
                            {/* Full Name */}
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                    {t('booking.fullName')} *
                                </label>
                                <input
                                    type="text"
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    placeholder={t('booking.fullNamePlaceholder')}
                                    className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#093b77] ${errors.fullName ? 'border-red-400' : 'border-slate-200'
                                        }`}
                                />
                                {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                            </div>

                            {/* Phone and Email in 2 columns */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                        {t('booking.phone')} *
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder={t('booking.phonePlaceholder')}
                                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#093b77] ${errors.phone ? 'border-red-400' : 'border-slate-200'
                                            }`}
                                    />
                                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                        {t('booking.email')} *
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder={t('booking.emailPlaceholder')}
                                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#093b77] ${errors.email ? 'border-red-400' : 'border-slate-200'
                                            }`}
                                    />
                                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                                </div>
                            </div>

                            {/* Date and Guests Count */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                        {t('booking.date')} *
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.preferredDate}
                                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#093b77] ${errors.preferredDate ? 'border-red-400' : 'border-slate-200'
                                            }`}
                                    />
                                    {errors.preferredDate && <p className="text-xs text-red-500 mt-1">{errors.preferredDate}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                        {t('booking.guestsCount')} *
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        max={experience.capacity || 50}
                                        value={formData.guestsCount}
                                        onChange={(e) => setFormData({ ...formData, guestsCount: parseInt(e.target.value) || 1 })}
                                        className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#093b77] ${errors.guestsCount ? 'border-red-400' : 'border-slate-200'
                                            }`}
                                    />
                                    {errors.guestsCount && <p className="text-xs text-red-500 mt-1">{errors.guestsCount}</p>}
                                </div>
                            </div>

                            {/* Additional Notes */}
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                    {t('booking.notes')}
                                </label>
                                <textarea
                                    rows="3"
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    placeholder={t('booking.notesPlaceholder')}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#093b77]"
                                />
                            </div>

                            {/* Submit CTA */}
                            <div className="pt-4 flex justify-end">
                                <Button
                                    type="submit"
                                    variant="orange"
                                    size="md"
                                    icon={ArrowIcon}
                                    iconPosition="end"
                                    className="w-full sm:w-auto px-8"
                                >
                                    {t('booking.continueToReview')}
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                {/* STEP 2: REVIEW */}
                {step === 2 && (
                    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 mb-1">{t('booking.summaryTitle')}</h2>
                            <p className="text-xs sm:text-sm text-slate-500">
                                {lang === 'ar' ? 'يرجى مراجعة تفاصيل طلبك قبل إرساله إلى فريق دَفّة' : 'Please review your details before submitting.'}
                            </p>
                        </div>

                        {/* Review Summary Grid */}
                        <div className="bg-slate-50 rounded-2xl p-6 space-y-4 border border-slate-200/80">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200">
                                <div>
                                    <span className="text-xs text-slate-400 block">{t('booking.fullName')}</span>
                                    <span className="text-sm font-bold text-slate-800">{formData.fullName}</span>
                                </div>
                                <div>
                                    <span className="text-xs text-slate-400 block">{t('booking.phone')}</span>
                                    <span className="text-sm font-bold text-slate-800 dir-ltr text-start">{formData.phone}</span>
                                </div>
                                <div>
                                    <span className="text-xs text-slate-400 block">{t('booking.email')}</span>
                                    <span className="text-sm font-bold text-slate-800">{formData.email}</span>
                                </div>
                                <div>
                                    <span className="text-xs text-slate-400 block">{t('booking.date')}</span>
                                    <span className="text-sm font-bold text-slate-800">{formData.preferredDate}</span>
                                </div>
                                <div>
                                    <span className="text-xs text-slate-400 block">{t('booking.guestsCount')}</span>
                                    <span className="text-sm font-bold text-slate-800">{formData.guestsCount} {t('common.guests')}</span>
                                </div>
                                <div>
                                    <span className="text-xs text-slate-400 block">{t('common.destination')}</span>
                                    <span className="text-sm font-bold text-slate-800 capitalize">{experience.destination}</span>
                                </div>
                            </div>

                            {formData.notes && (
                                <div>
                                    <span className="text-xs text-slate-400 block mb-1">{t('booking.notes')}</span>
                                    <p className="text-sm text-slate-700 bg-white p-3 rounded-xl border border-slate-200/60">
                                        {formData.notes}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Legal / Pending Notice */}
                        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-[#093b77] leading-relaxed flex items-start gap-2.5">
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                            <span>{t('booking.reviewNotice')}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 cursor-pointer"
                            >
                                {t('booking.editRequest')}
                            </button>

                            <Button
                                onClick={handleFinalSubmit}
                                variant="orange"
                                size="md"
                                disabled={isSubmitting}
                                className="w-full sm:w-auto px-8"
                            >
                                {isSubmitting ? t('common.loading') : t('booking.submitRequest')}
                            </Button>
                        </div>
                    </div>
                )}

                {/* STEP 3: CONFIRMATION */}
                {step === 3 && submittedRequest && (
                    <div className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200/80 shadow-lg text-center space-y-6">

                        {/* Success Icon */}
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm animate-bounce-short">
                            <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
                        </div>

                        {/* Title & Feedback */}
                        <div className="space-y-2">
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                {t('booking.successTitle')}
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
                                {t('booking.successMessage')}
                            </p>
                        </div>

                        {/* Reference Number Card */}
                        <div className="bg-slate-50 rounded-2xl p-6 max-w-md mx-auto border border-slate-200/80 space-y-3">
                            <span className="px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold inline-block">
                                {t('booking.statusBadge')}
                            </span>

                            <div className="text-xs text-slate-500">{t('booking.referenceLabel')}</div>
                            <div className="text-2xl font-black tracking-wider text-[#093b77] font-mono">
                                {submittedRequest.id}
                            </div>
                        </div>

                        {/* Next Steps Guidance */}
                        <div className="bg-blue-50/70 rounded-2xl p-6 max-w-lg mx-auto text-start border border-blue-200/60 space-y-3">
                            <h4 className="font-bold text-[#093b77] text-sm flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                {t('booking.nextStepsTitle')}
                            </h4>
                            <ul className="space-y-2 text-xs text-slate-700">
                                <li className="flex items-start gap-2">
                                    <span className="w-4 h-4 rounded-full bg-[#093b77] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">1</span>
                                    <span>{t('booking.nextStep1')}</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="w-4 h-4 rounded-full bg-[#093b77] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">2</span>
                                    <span>{t('booking.nextStep2')}</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="w-4 h-4 rounded-full bg-[#093b77] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">3</span>
                                    <span>{t('booking.nextStep3')}</span>
                                </li>
                            </ul>
                        </div>

                        {/* Return Button */}
                        <div className="pt-4">
                            <Button to="/" variant="primary" size="md">
                                {t('common.backToHome')}
                            </Button>
                        </div>

                    </div>
                )}

            </div>
        </div>
    );
};
