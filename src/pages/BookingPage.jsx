
import React, { useEffect, useMemo, useState } from 'react';
import {
    useParams,
    useNavigate,
    useSearchParams,
} from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext';
import { experienceService } from '../services/experienceService';
import { bookingService } from '../services/bookingService';
import { PAYMENT_METHODS, PAYMENT_NOTICE } from '../config/payment';

import {
    Anchor,
    CalendarDays,
    Clock3,
    Users,
    MapPin,
    CheckCircle2,
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    CreditCard,
    Copy,
    FileText,
    ShieldCheck,
    UserRound,
    Phone,
    Mail,
    MessageSquare,
} from 'lucide-react';

// IMPORTANT:
// Set this to the SAME value used by ExperienceDetailsPage.
const SERVICE_FEE_RATE = 0.03;

const getLocalized = (value, lang) => {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value[lang] || value.en || value.ar || '';
};

const formatDate = (value, lang) => {
    if (!value) return '—';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat(
        lang === 'ar' ? 'ar-EG' : 'en-GB',
        {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }
    ).format(date);
};

const toLocalDateInput = (value) => {
    if (!value) return '';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '';

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

const formatMoney = (value, lang) =>
    new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(
        Math.round(value || 0)
    );

export const BookingPage = () => {
    const { experienceId } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const { t, lang, dir } = useLanguage();
    const isArabic = lang === 'ar';
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    const [experiences, setExperiences] = useState([]);
    const [experience, setExperience] = useState(null);
    const [loading, setLoading] = useState(true);

    const [step, setStep] = useState(1);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        notes: '',
    });

    const [submittedRequest, setSubmittedRequest] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('vodafoneCash');

    // Read the selections made on ExperienceDetailsPage.
    const initialStart = searchParams.get('start');
    const initialEnd = searchParams.get('end');

    const [bookingDetails, setBookingDetails] = useState({
        start: initialStart || '',
        end: initialEnd || '',
        guests: Math.max(1, Number(searchParams.get('guests')) || 2),
        children: searchParams.get('children') === 'true',
        time: searchParams.get('time') || '',
        services: (searchParams.get('services') || '')
            .split(',')
            .filter(Boolean),
    });

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });

        const fetchExperiences = async () => {
            setLoading(true);

            try {
                const data = await experienceService.getAll();
                const list = data || [];

                setExperiences(list);

                if (experienceId) {
                    const selected = list.find(
                        (item) => String(item.id) === String(experienceId)
                    );

                    setExperience(selected || null);
                }
            } catch (error) {
                console.error('Failed to fetch experiences:', error);
                setExperiences([]);
            } finally {
                setLoading(false);
            }
        };

        fetchExperiences();
    }, [experienceId]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [step]);

    const handleExperienceSelect = (id) => {
        const selected = experiences.find(
            (item) => String(item.id) === String(id)
        );

        setExperience(selected || null);
        setErrors((prev) => ({ ...prev, experience: '' }));
    };

    const days = useMemo(() => {
        if (!bookingDetails.start) return 1;

        const start = new Date(bookingDetails.start);
        const end = bookingDetails.end
            ? new Date(bookingDetails.end)
            : start;

        if (
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime())
        ) {
            return 1;
        }

        return Math.max(
            1,
            Math.round((end - start) / 86400000) + 1
        );
    }, [bookingDetails.start, bookingDetails.end]);

    const selectedServices = useMemo(() => {
        const services = experience?.services || [];

        return services.filter((service) =>
            bookingDetails.services.includes(String(service.id))
        );
    }, [experience, bookingDetails.services]);

    const baseTotal = useMemo(() => {
        return days * Number(experience?.price || 0);
    }, [days, experience]);

    const servicesTotal = useMemo(() => {
        return selectedServices.reduce((sum, service) => {
            const servicePrice = Number(service.price || 0);
            const quantity = service.perPerson
                ? bookingDetails.guests
                : 1;

            return sum + servicePrice * quantity * days;
        }, 0);
    }, [selectedServices, bookingDetails.guests, days]);

    const serviceFee = Math.round(
        (baseTotal + servicesTotal) * SERVICE_FEE_RATE
    );

    const total = baseTotal + servicesTotal + serviceFee;

    const currency = t('common.currency');

    const validateCustomer = () => {
        const nextErrors = {};

        if (!formData.fullName.trim()) {
            nextErrors.fullName = isArabic
                ? 'يرجى إدخال الاسم بالكامل'
                : 'Full name is required';
        }

        if (!formData.phone.trim()) {
            nextErrors.phone = isArabic
                ? 'يرجى إدخال رقم الهاتف'
                : 'Phone number is required';
        } else if (formData.phone.trim().length < 8) {
            nextErrors.phone = isArabic
                ? 'رقم الهاتف غير صالح'
                : 'Please enter a valid phone number';
        }

        if (!formData.email.trim()) {
            nextErrors.email = isArabic
                ? 'يرجى إدخال البريد الإلكتروني'
                : 'Email is required';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            nextErrors.email = isArabic
                ? 'صيغة البريد الإلكتروني غير صحيحة'
                : 'Invalid email address';
        }

        if (!bookingDetails.start) {
            nextErrors.date = isArabic
                ? 'تاريخ الرحلة غير محدد'
                : 'Please select a trip date';
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleCustomerSubmit = async (event) => {
        event.preventDefault();

        if (!experience) {
            setErrors({
                experience: isArabic
                    ? 'يرجى اختيار التجربة أولاً'
                    : 'Please select an experience first',
            });
            setStep(1);
            return;
        }

        if (!validateCustomer()) return;

        setIsSubmitting(true);

        try {
            const newRequest = await bookingService.createRequest({
                experienceId: experience.id,
                experienceTitle: getLocalized(experience.title, lang),
                destination: getLocalized(experience.destination, lang),

                // Booking selections
                startDate: bookingDetails.start,
                endDate: bookingDetails.end || bookingDetails.start,
                preferredDate: toLocalDateInput(bookingDetails.start),
                time: bookingDetails.time,
                days,
                guestsCount: bookingDetails.guests,
                hasChildren: bookingDetails.children,
                selectedServices: selectedServices.map((service) => ({
                    id: service.id,
                    title: getLocalized(service.title, lang),
                    price: service.price,
                    perPerson: service.perPerson,
                })),

                // Customer information
                ...formData,

                // Price breakdown
                price: experience.price,
                priceUnit: experience.priceUnit,
                baseTotal,
                servicesTotal,
                serviceFee,
                total,

                // Payment
                paymentMethod: null,
                paymentStatus: 'awaiting_confirmation',
            });

            setSubmittedRequest(newRequest);
            setStep(3);
        } catch (error) {
            console.error('Booking submission failed:', error);
            setErrors({
                submit: isArabic
                    ? 'حدث خطأ أثناء إرسال الطلب. حاول مرة أخرى.'
                    : 'Something went wrong. Please try again.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handlePaymentSelect = async (method) => {
        setPaymentMethod(method);

        if (!submittedRequest?.id) return;

        try {
            const updated = await bookingService.updateRequest(
                submittedRequest.id,
                {
                    paymentMethod: method,
                    paymentStatus: 'awaiting_confirmation',
                }
            );

            if (updated) setSubmittedRequest(updated);
        } catch (error) {
            console.error('Failed to update payment method:', error);
        }
    };

    const copyPaymentAccount = async () => {
        const account = PAYMENT_METHODS[paymentMethod]?.account;

        if (!account) return;

        try {
            await navigator.clipboard.writeText(account);
        } catch (error) {
            console.error('Could not copy payment details:', error);
        }
    };

    const text = (en, ar) => (isArabic ? ar : en);

    const inputClass = (field) =>
        `w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#093b77] focus:ring-2 focus:ring-[#093b77]/10 ${
            errors[field] ? 'border-red-400' : 'border-slate-200'
        }`;

    const pageTitle = [
        text('Trip details', 'تفاصيل الرحلة'),
        text('Your information', 'بياناتك'),
        text('Booking receipt', 'إيصال الحجز'),
    ];

    const progressLabels = [
        text('Trip', 'الرحلة'),
        text('Details', 'بياناتك'),
        text('Receipt', 'الإيصال'),
    ];

    if (loading) {
        return (
            <div className="min-h-[100svh] flex items-center justify-center bg-slate-50 pt-24">
                <div className="text-sm font-semibold text-slate-500">
                    {t('common.loading')}
                </div>
            </div>
        );
    }

    if (experienceId && !experience) {
        return (
            <div className="min-h-[100svh] flex flex-col items-center justify-center gap-5 px-4 pt-24 text-center">
                <h2 className="text-2xl font-black text-slate-900">
                    {text('Experience not found', 'التجربة غير موجودة')}
                </h2>

                <button
                    onClick={() => navigate('/experiences')}
                    className="rounded-xl bg-[#093b77] px-6 py-3 text-sm font-bold text-white"
                >
                    {text('Explore experiences', 'استكشف التجارب')}
                </button>
            </div>
        );
    }

    const selectedPayment = PAYMENT_METHODS[paymentMethod];

    return (
        <main
            dir={dir}
            className="min-h-[100svh] bg-[#f5f7fa] px-4 pb-12 pt-28 text-slate-900 sm:px-6 lg:px-8"
        >
            <div className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-6xl flex-col">
                {/* Header */}
                <header className="mb-8">
                    <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#093b77]">
                        <Anchor size={15} />
                        DAFFA / BOOKING
                    </div>

                    <h1 className="text-3xl font-black tracking-tight text-[#093b77] sm:text-4xl">
                        {pageTitle[step - 1]}
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
                        {step === 1 &&
                            text(
                                'Review the experience and trip selections before continuing.',
                                'راجع تفاصيل التجربة واختيارات الرحلة قبل المتابعة.'
                            )}
                        {step === 2 &&
                            text(
                                'Tell us how we can reach you about your booking.',
                                'أدخل بيانات التواصل حتى يتمكن فريق دَفّة من متابعة طلبك.'
                            )}
                        {step === 3 &&
                            text(
                                'Your booking request has been created. Review your receipt and payment instructions.',
                                'تم إنشاء طلب الحجز. راجع الإيصال وتعليمات الدفع.'
                            )}
                    </p>
                </header>

                {/* Progress */}
                <div className="mb-8 grid grid-cols-3 gap-2">
                    {progressLabels.map((label, index) => {
                        const active = step >= index + 1;

                        return (
                            <div key={label}>
                                <div
                                    className={`h-1.5 rounded-full ${
                                        active ? 'bg-[#093b77]' : 'bg-slate-200'
                                    }`}
                                />
                                <div
                                    className={`mt-2 text-xs font-bold ${
                                        active ? 'text-[#093b77]' : 'text-slate-400'
                                    }`}
                                >
                                    0{index + 1} — {label}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* STEP 1: TRIP SUMMARY */}
                {step === 1 && (
                    <section className="grid flex-1 items-start gap-6 lg:grid-cols-[1.5fr_0.8fr]">
                        <div className="space-y-6">
                            {!experience && (
                                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                                    <label className="mb-3 block text-sm font-bold">
                                        {text('Choose an experience', 'اختر التجربة')}
                                    </label>

                                    <select
                                        value=""
                                        onChange={(event) =>
                                            handleExperienceSelect(event.target.value)
                                        }
                                        className={inputClass('experience')}
                                    >
                                        <option value="">
                                            {text('Select an experience', 'اختر من القائمة')}
                                        </option>

                                        {experiences.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {getLocalized(item.title, lang)}
                                            </option>
                                        ))}
                                    </select>

                                    {errors.experience && (
                                        <p className="mt-2 text-xs text-red-500">
                                            {errors.experience}
                                        </p>
                                    )}
                                </div>
                            )}

                            {experience && (
                                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                    <div className="grid sm:grid-cols-[220px_1fr]">
                                        <img
                                            src={experience.images?.[0]}
                                            alt={getLocalized(experience.title, lang)}
                                            className="h-52 w-full object-cover sm:h-full"
                                        />

                                        <div className="p-5 sm:p-6">
                                            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#093b77]">
                                                {getLocalized(experience.destination, lang)}
                                            </div>

                                            <h2 className="text-xl font-black text-[#093b77]">
                                                {getLocalized(experience.title, lang)}
                                            </h2>

                                            <p className="mt-3 text-sm text-slate-500">
                                                {text('Starting from', 'يبدأ السعر من')}
                                            </p>

                                            <p className="mt-1 text-lg font-black text-slate-900">
                                                {formatMoney(experience.price, lang)} {currency}
                                                <span className="text-xs font-medium text-slate-400">
                                                    {' '}/ {t(`common.${experience.priceUnit}`)}
                                                </span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 border-t border-slate-100 p-5 sm:grid-cols-4">
                                        <div>
                                            <CalendarDays className="mb-2 text-[#093b77]" size={19} />
                                            <p className="text-xs text-slate-400">
                                                {text('Start date', 'تاريخ البداية')}
                                            </p>
                                            <p className="mt-1 text-sm font-bold">
                                                {formatDate(bookingDetails.start, lang)}
                                            </p>
                                        </div>

                                        <div>
                                            <CalendarDays className="mb-2 text-[#093b77]" size={19} />
                                            <p className="text-xs text-slate-400">
                                                {text('End date', 'تاريخ النهاية')}
                                            </p>
                                            <p className="mt-1 text-sm font-bold">
                                                {formatDate(
                                                    bookingDetails.end || bookingDetails.start,
                                                    lang
                                                )}
                                            </p>
                                        </div>

                                        <div>
                                            <Users className="mb-2 text-[#093b77]" size={19} />
                                            <p className="text-xs text-slate-400">
                                                {text('Guests', 'الضيوف')}
                                            </p>
                                            <p className="mt-1 text-sm font-bold">
                                                {bookingDetails.guests}
                                            </p>
                                        </div>

                                        <div>
                                            <Clock3 className="mb-2 text-[#093b77]" size={19} />
                                            <p className="text-xs text-slate-400">
                                                {text('Departure time', 'وقت الرحلة')}
                                            </p>
                                            <p className="mt-1 text-sm font-bold">
                                                {bookingDetails.time || '—'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {experience && (
                                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                                    <h3 className="mb-4 flex items-center gap-2 font-black text-[#093b77]">
                                        <ShieldCheck size={19} />
                                        {text('Additional selections', 'الاختيارات الإضافية')}
                                    </h3>

                                    <div className="flex flex-wrap gap-2">
                                        <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-[#093b77]">
                                            {days} {text('day(s)', 'يوم')}
                                        </span>

                                        <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-[#093b77]">
                                            {bookingDetails.children
                                                ? text('Children included', 'يوجد أطفال')
                                                : text('Adults only', 'بالغون فقط')}
                                        </span>
                                    </div>

                                    <div className="mt-5 border-t border-slate-100 pt-4">
                                        <p className="mb-3 text-xs font-bold text-slate-400">
                                            {text('Selected services', 'الخدمات المختارة')}
                                        </p>

                                        {selectedServices.length > 0 ? (
                                            <div className="space-y-3">
                                                {selectedServices.map((service) => (
                                                    <div
                                                        key={service.id}
                                                        className="flex items-center justify-between gap-3 text-sm"
                                                    >
                                                        <span className="font-semibold text-slate-700">
                                                            {getLocalized(service.title, lang)}
                                                        </span>

                                                        <span className="font-bold text-[#093b77]">
                                                            {formatMoney(
                                                                Number(service.price) *
                                                                    (service.perPerson
                                                                        ? bookingDetails.guests
                                                                        : 1) *
                                                                    days,
                                                                lang
                                                            )}{' '}
                                                            {currency}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-slate-400">
                                                {text('No extra services selected.', 'لم يتم اختيار خدمات إضافية.')}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Price summary */}
                        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                            <h3 className="mb-5 text-lg font-black text-[#093b77]">
                                {text('Price summary', 'ملخص التكلفة')}
                            </h3>

                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between gap-3">
                                    <span className="text-slate-500">
                                        {text('Trip price', 'سعر الرحلة')}
                                    </span>
                                    <strong>{formatMoney(baseTotal, lang)} {currency}</strong>
                                </div>

                                <div className="flex justify-between gap-3">
                                    <span className="text-slate-500">
                                        {text('Additional services', 'الخدمات الإضافية')}
                                    </span>
                                    <strong>{formatMoney(servicesTotal, lang)} {currency}</strong>
                                </div>

                                {serviceFee > 0 && (
                                    <div className="flex justify-between gap-3">
                                        <span className="text-slate-500">
                                            {text('Service fee', 'رسوم الخدمة')}
                                        </span>
                                        <strong>{formatMoney(serviceFee, lang)} {currency}</strong>
                                    </div>
                                )}

                                <div className="border-t border-dashed border-slate-200 pt-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-bold">
                                            {text('Estimated total', 'الإجمالي التقديري')}
                                        </span>
                                        <strong className="text-xl font-black text-[#093b77]">
                                            {formatMoney(total, lang)} {currency}
                                        </strong>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 rounded-xl bg-blue-50 p-3 text-xs leading-6 text-[#093b77]">
                                <AlertCircle size={16} className="mb-1 inline-block" />
                                {' '}
                                {text(
                                    'Your request will be reviewed by the DAFFA team before it is confirmed.',
                                    'سيتم مراجعة طلبك من فريق دَفّة قبل تأكيد الحجز.'
                                )}
                            </div>

                            <button
                                type="button"
                                disabled={!experience}
                                onClick={() => setStep(2)}
                                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#093b77] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#062d5d] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {text('Continue to details', 'متابعة إلى البيانات')}
                                <ArrowIcon size={17} />
                            </button>
                        </aside>
                    </section>
                )}

                {/* STEP 2: CUSTOMER DETAILS */}
                {step === 2 && (
                    <section className="grid flex-1 items-start gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                        <form
                            onSubmit={handleCustomerSubmit}
                            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
                        >
                            <h2 className="mb-1 text-xl font-black text-[#093b77]">
                                {text('Contact information', 'بيانات التواصل')}
                            </h2>

                            <p className="mb-7 text-sm text-slate-500">
                                {text(
                                    'Please provide accurate details so our team can contact you.',
                                    'تأكد من إدخال بيانات صحيحة حتى يتمكن فريقنا من التواصل معك.'
                                )}
                            </p>

                            <div className="space-y-5">
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
                                        <UserRound size={15} />
                                        {text('Full name', 'الاسم بالكامل')} *
                                    </label>

                                    <input
                                        value={formData.fullName}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                fullName: e.target.value,
                                            })
                                        }
                                        className={inputClass('fullName')}
                                        placeholder={text('Your full name', 'اكتب اسمك بالكامل')}
                                    />

                                    {errors.fullName && (
                                        <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
                                    )}
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
                                            <Phone size={15} />
                                            {text('Phone number', 'رقم الهاتف')} *
                                        </label>

                                        <input
                                            type="tel"
                                            dir="ltr"
                                            value={formData.phone}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    phone: e.target.value,
                                                })
                                            }
                                            className={inputClass('phone')}
                                            placeholder="01XXXXXXXXX"
                                        />

                                        {errors.phone && (
                                            <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
                                            <Mail size={15} />
                                            {text('Email address', 'البريد الإلكتروني')} *
                                        </label>

                                        <input
                                            type="email"
                                            dir="ltr"
                                            value={formData.email}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    email: e.target.value,
                                                })
                                            }
                                            className={inputClass('email')}
                                            placeholder="name@example.com"
                                        />

                                        {errors.email && (
                                            <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
                                        <MessageSquare size={15} />
                                        {text('Additional notes', 'ملاحظات إضافية')}
                                    </label>

                                    <textarea
                                        rows={4}
                                        value={formData.notes}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                notes: e.target.value,
                                            })
                                        }
                                        className={inputClass('notes')}
                                        placeholder={text(
                                            'Any special requests or additional information...',
                                            'هل لديك أي طلبات خاصة أو معلومات إضافية؟'
                                        )}
                                    />
                                </div>
                            </div>

                            {errors.submit && (
                                <p className="mt-4 text-sm text-red-500">{errors.submit}</p>
                            )}

                            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
                                >
                                    {text('Back to trip details', 'العودة لتفاصيل الرحلة')}
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-[#093b77] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#062d5d] disabled:opacity-60"
                                >
                                    {isSubmitting
                                        ? text('Submitting...', 'جارٍ الإرسال...')
                                        : text('Create booking request', 'إرسال طلب الحجز')}
                                    <ArrowIcon size={17} />
                                </button>
                            </div>
                        </form>

                        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                            <h3 className="mb-4 font-black text-[#093b77]">
                                {text('Your trip', 'رحلتك')}
                            </h3>

                            <p className="font-bold">
                                {getLocalized(experience?.title, lang)}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                <MapPin size={13} className="me-1 inline" />
                                {getLocalized(experience?.destination, lang)}
                            </p>

                            <div className="my-5 space-y-3 border-y border-slate-100 py-4 text-sm">
                                <div className="flex justify-between gap-3">
                                    <span className="text-slate-500">{text('Date', 'التاريخ')}</span>
                                    <strong>{formatDate(bookingDetails.start, lang)}</strong>
                                </div>

                                <div className="flex justify-between gap-3">
                                    <span className="text-slate-500">{text('Guests', 'الضيوف')}</span>
                                    <strong>{bookingDetails.guests}</strong>
                                </div>

                                <div className="flex justify-between gap-3">
                                    <span className="text-slate-500">{text('Duration', 'المدة')}</span>
                                    <strong>{days} {text('day(s)', 'يوم')}</strong>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold">
                                    {text('Total', 'الإجمالي')}
                                </span>
                                <strong className="text-xl font-black text-[#093b77]">
                                    {formatMoney(total, lang)} {currency}
                                </strong>
                            </div>
                        </aside>
                    </section>
                )}

                {/* STEP 3: RECEIPT & PAYMENT */}
                {step === 3 && submittedRequest && (
                    <section className="grid flex-1 items-start gap-6 lg:grid-cols-[1fr_0.85fr]">
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="bg-[#093b77] p-6 text-white sm:p-8">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                                        <CheckCircle2 size={27} />
                                    </div>

                                    <span className="rounded-full bg-amber-400/15 px-3 py-1.5 text-xs font-bold text-amber-200">
                                        {text('Pending', 'قيد المراجعة')}
                                    </span>
                                </div>

                                <h2 className="text-2xl font-black">
                                    {text('Booking request received', 'تم استلام طلب الحجز')}
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-white/70">
                                    {text(
                                        'Keep this receipt for your reference. Your booking is not confirmed yet.',
                                        'احتفظ بهذا الإيصال للرجوع إليه. الحجز لم يتم تأكيده بعد.'
                                    )}
                                </p>
                            </div>

                            <div className="space-y-6 p-5 sm:p-8">
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-5">
                                    <div>
                                        <p className="text-xs text-slate-400">
                                            {text('Booking reference', 'رقم الطلب')}
                                        </p>
                                        <p className="mt-1 font-mono text-lg font-black tracking-wide text-[#093b77]">
                                            {submittedRequest.id}
                                        </p>
                                    </div>

                                    <FileText className="text-[#093b77]" size={25} />
                                </div>

                                <div>
                                    <h3 className="mb-4 text-sm font-black text-[#093b77]">
                                        {text('Trip information', 'تفاصيل الرحلة')}
                                    </h3>

                                    <p className="font-bold">
                                        {submittedRequest.experienceTitle}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {submittedRequest.destination}
                                    </p>

                                    <div className="mt-4 grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-slate-400">{text('Start date', 'تاريخ البداية')}</p>
                                            <p className="mt-1 text-sm font-bold">
                                                {formatDate(submittedRequest.startDate, lang)}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400">{text('End date', 'تاريخ النهاية')}</p>
                                            <p className="mt-1 text-sm font-bold">
                                                {formatDate(submittedRequest.endDate, lang)}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400">{text('Guests', 'الضيوف')}</p>
                                            <p className="mt-1 text-sm font-bold">
                                                {submittedRequest.guestsCount}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400">{text('Departure time', 'وقت الرحلة')}</p>
                                            <p className="mt-1 text-sm font-bold">
                                                {submittedRequest.time || '—'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-slate-100 pt-5">
                                    <h3 className="mb-4 text-sm font-black text-[#093b77]">
                                        {text('Customer information', 'بيانات العميل')}
                                    </h3>

                                    <div className="space-y-2 text-sm">
                                        <p><span className="text-slate-400">{text('Name:', 'الاسم:')}</span> {submittedRequest.fullName}</p>
                                        <p><span className="text-slate-400">{text('Phone:', 'الهاتف:')}</span> {submittedRequest.phone}</p>
                                        <p><span className="text-slate-400">{text('Email:', 'البريد:')}</span> {submittedRequest.email}</p>
                                    </div>
                                </div>

                                <div className="border-t border-slate-100 pt-5">
                                    <h3 className="mb-4 text-sm font-black text-[#093b77]">
                                        {text('Payment breakdown', 'تفاصيل التكلفة')}
                                    </h3>

                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-slate-500">{text('Trip price', 'سعر الرحلة')}</span>
                                            <strong>{formatMoney(submittedRequest.baseTotal, lang)} {currency}</strong>
                                        </div>

                                        <div className="flex justify-between">
                                            <span className="text-slate-500">{text('Additional services', 'الخدمات الإضافية')}</span>
                                            <strong>{formatMoney(submittedRequest.servicesTotal, lang)} {currency}</strong>
                                        </div>

                                        {submittedRequest.serviceFee > 0 && (
                                            <div className="flex justify-between">
                                                <span className="text-slate-500">{text('Service fee', 'رسوم الخدمة')}</span>
                                                <strong>{formatMoney(submittedRequest.serviceFee, lang)} {currency}</strong>
                                            </div>
                                        )}

                                        <div className="flex justify-between border-t border-dashed border-slate-200 pt-4 text-base">
                                            <strong>{text('Total amount', 'الإجمالي')}</strong>
                                            <strong className="text-xl font-black text-[#093b77]">
                                                {formatMoney(submittedRequest.total, lang)} {currency}
                                            </strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment methods */}
                        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#093b77]">
                                    <CreditCard size={20} />
                                </div>

                                <div>
                                    <h3 className="font-black text-[#093b77]">
                                        {text('Payment method', 'طريقة الدفع')}
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        {text('Choose your preferred method', 'اختر وسيلة الدفع المناسبة')}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {Object.values(PAYMENT_METHODS).map((method) => (
                                    <button
                                        key={method.id}
                                        type="button"
                                        onClick={() => handlePaymentSelect(method.id)}
                                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-start transition ${
                                            paymentMethod === method.id
                                                ? 'border-[#093b77] bg-blue-50/60 ring-1 ring-[#093b77]'
                                                : 'border-slate-200 hover:border-slate-300'
                                        }`}
                                    >
                                        <div>
                                            <p className="text-sm font-black text-slate-800">
                                                {method.name}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                {method.id === 'vodafoneCash'
                                                    ? text('Mobile wallet', 'محفظة إلكترونية')
                                                    : text('Instant bank transfer', 'تحويل بنكي فوري')}
                                            </p>
                                        </div>

                                        <span
                                            className={`h-4 w-4 rounded-full border-2 ${
                                                paymentMethod === method.id
                                                    ? 'border-[#093b77] bg-[#093b77] ring-2 ring-white'
                                                    : 'border-slate-300'
                                            }`}
                                        />
                                    </button>
                                ))}
                            </div>

                            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                                <p className="text-xs font-bold text-slate-500">
                                    {text('Transfer to this account', 'حوّل إلى الحساب التالي')}
                                </p>

                                <div className="mt-3 flex items-center justify-between gap-3">
                                    <span
                                        dir="ltr"
                                        className="break-all font-mono text-lg font-black text-[#093b77]"
                                    >
                                        {selectedPayment.account}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={copyPaymentAccount}
                                        aria-label={text('Copy account', 'نسخ الحساب')}
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#093b77] transition hover:bg-blue-50"
                                    >
                                        <Copy size={16} />
                                    </button>
                                </div>

                                <p className="mt-3 text-xs leading-6 text-slate-500">
                                    {selectedPayment.description}
                                </p>
                            </div>

                            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
                                <strong className="mb-1 block">
                                    {text('Test payment details', 'بيانات دفع تجريبية')}
                                </strong>
                                {PAYMENT_NOTICE[lang] || PAYMENT_NOTICE.en}
                            </div>

                            <div className="mt-5 rounded-xl bg-blue-50 p-4 text-xs leading-6 text-[#093b77]">
                                <div className="mb-1 flex items-center gap-2 font-black">
                                    <ShieldCheck size={16} />
                                    {text('Payment confirmation', 'تأكيد الدفع')}
                                </div>

                                {text(
                                    'Your payment status remains pending until the transfer is checked by the DAFFA team. Selecting a method does not confirm payment.',
                                    'ستظل حالة الدفع معلّقة حتى يراجع فريق دَفّة التحويل. اختيار وسيلة الدفع لا يعني تأكيد الدفع.'
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className="mt-6 w-full rounded-xl bg-[#093b77] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#062d5d]"
                            >
                                {text('Back to home', 'العودة للرئيسية')}
                            </button>
                        </aside>
                    </section>
                )}
            </div>
        </main>
    );
};
