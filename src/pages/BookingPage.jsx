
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
import { sendBookingToWhatsApp } from '../utils/whatsapp';
import {
    SERVICE_FEE_RATE,
    calculateHours,
    calculateBasePrice,
    calculateServicePrice,
    getPriceUnitLabel,
    getServiceUnitLabel,
} from '../utils/pricing';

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
    Minus,
    Plus,
    Check,
} from 'lucide-react';

const DEPARTURE_SLOTS = [
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
];

const END_TIME_SLOTS = [
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
    '23:00',
];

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
    const [isSendingWhatsApp, setIsSendingWhatsApp] = useState(false);
    const [whatsappError, setWhatsappError] = useState('');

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
        time: searchParams.get('time') || '10:00',
        endTime: searchParams.get('endTime') || '12:00',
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
        setBookingDetails((prev) => ({
            ...prev,
            services: [],
            guests: selected?.capacity
                ? Math.min(prev.guests, selected.capacity)
                : prev.guests,
        }));
        setErrors((prev) => ({ ...prev, experience: '' }));
    };

    const toggleService = (serviceId) => {
        const idStr = String(serviceId);
        setBookingDetails((prev) => {
            const exists = prev.services.includes(idStr);
            return {
                ...prev,
                services: exists
                    ? prev.services.filter((id) => id !== idStr)
                    : [...prev.services, idStr],
            };
        });
    };

    const isHourly = experience?.priceUnit === 'perHour';
    const isPerPerson = experience?.priceUnit === 'perPerson';
    const isMultiDay = Boolean(
        experience?.supportsMultiDay || experience?.priceUnit === 'perDay'
    );

    const hours = useMemo(() => {
        if (!isHourly) return 0;
        return calculateHours(bookingDetails.time, bookingDetails.endTime);
    }, [isHourly, bookingDetails.time, bookingDetails.endTime]);

    const handleStep1Continue = () => {
        if (!experience) {
            setErrors((prev) => ({
                ...prev,
                experience: isArabic
                    ? 'يرجى اختيار التجربة أولاً'
                    : 'Please select an experience first',
            }));
            return;
        }
        if (!bookingDetails.start) {
            setErrors((prev) => ({
                ...prev,
                date: isArabic
                    ? 'يرجى تحديد تاريخ الرحلة'
                    : 'Please select a trip date',
            }));
            document.getElementById('booking-start-date')?.focus();
            return;
        }
        if (!bookingDetails.time) {
            setErrors((prev) => ({
                ...prev,
                time: isArabic
                    ? 'يرجى تحديد وقت بداية الرحلة'
                    : 'Please select a start time',
            }));
            document.getElementById('booking-time')?.focus();
            return;
        }
        if (isHourly && (!bookingDetails.endTime || hours <= 0)) {
            setErrors((prev) => ({
                ...prev,
                time: isArabic
                    ? 'يجب أن يكون وقت النهاية بعد وقت البداية'
                    : 'End time must be after start time',
            }));
            document.getElementById('booking-end-time')?.focus();
            return;
        }
        setErrors((prev) => ({ ...prev, date: '', time: '', experience: '' }));
        setStep(2);
    };

    const days = useMemo(() => {
        if (!bookingDetails.start || !isMultiDay || !bookingDetails.end) return 1;

        const start = new Date(bookingDetails.start);
        const end = new Date(bookingDetails.end);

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
    }, [bookingDetails.start, bookingDetails.end, isMultiDay]);

    const selectedServices = useMemo(() => {
        const services = experience?.services || [];

        return services.filter((service) =>
            bookingDetails.services.includes(String(service.id))
        );
    }, [experience, bookingDetails.services]);

    const baseTotal = useMemo(() => {
        if (!experience) return 0;
        return calculateBasePrice({
            price: experience.price,
            priceUnit: experience.priceUnit,
            guests: bookingDetails.guests,
            hours: isHourly ? hours : 1,
            days,
        });
    }, [experience, bookingDetails.guests, hours, days, isHourly]);

    const servicesTotal = useMemo(() => {
        return selectedServices.reduce(
            (sum, service) =>
                sum +
                calculateServicePrice(service, {
                    guests: bookingDetails.guests,
                    hours: isHourly ? Math.max(hours, 1) : 1,
                    days,
                }),
            0
        );
    }, [selectedServices, bookingDetails.guests, hours, days, isHourly]);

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
                endDate: isMultiDay && bookingDetails.end ? bookingDetails.end : bookingDetails.start,
                preferredDate: toLocalDateInput(bookingDetails.start),
                time: bookingDetails.time,
                startTime: bookingDetails.time,
                endTime: isHourly ? bookingDetails.endTime : null,
                hours: isHourly ? hours : null,
                days,
                guestsCount: bookingDetails.guests,
                hasChildren: bookingDetails.children,
                selectedServices: selectedServices.map((service) => ({
                    id: service.id,
                    title: getLocalized(service.title, lang),
                    price: service.price,
                    unit: service.unit || (service.perPerson ? 'perPerson' : 'perTrip'),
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
        `w-full rounded-xl border bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[#2E8BFF] focus:ring-2 focus:ring-[#2E8BFF]/20 ${
            errors[field] ? 'border-red-400' : 'border-[var(--border-default)]'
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
            <div className="min-h-[100svh] flex items-center justify-center bg-[var(--bg-page)] pt-24">
                <div className="text-sm font-semibold text-[var(--text-secondary)]">
                    {t('common.loading')}
                </div>
            </div>
        );
    }

    if (experienceId && !experience) {
        return (
            <div className="min-h-[100svh] flex flex-col items-center justify-center gap-5 px-4 pt-24 text-center">
                <h2 className="text-2xl font-black text-[var(--text-primary)]">
                    {text('Experience not found', 'التجربة غير موجودة')}
                </h2>

                <button
                    onClick={() => navigate('/experiences')}
                    className="rounded-xl bg-[#F1FF39] px-6 py-3 text-sm font-bold text-[#0A192F]"
                >
                    {text('Explore experiences', 'استكشف التجارب')}
                </button>
            </div>
        );
    }

    const selectedPayment = PAYMENT_METHODS[paymentMethod];


    const handleSendToWhatsApp = async () => {
    if (!submittedRequest?.id || !paymentMethod) return;

    setIsSendingWhatsApp(true);
    setWhatsappError('');

    try {
        // Save the selected payment method before opening WhatsApp.
        const updatedRequest = await bookingService.updateRequest(
            submittedRequest.id,
            {
                paymentMethod,
                paymentStatus: 'awaiting_confirmation',
            }
        );

        const requestData = updatedRequest || {
            ...submittedRequest,
            paymentMethod,
            paymentStatus: 'awaiting_confirmation',
        };

        setSubmittedRequest(requestData);

        const whatsappUrl = sendBookingToWhatsApp({
            experience,
            ownerName: getLocalized(experience?.ownerName, lang),
            lang,
            currency,

            // Customer information
            customer: {
                name: requestData.fullName,
                phone: requestData.phone,
                email: requestData.email,
                notes: requestData.notes,
            },

            // Trip details
            startDate: new Date(requestData.startDate),
            endDate: new Date(
                requestData.endDate || requestData.startDate
            ),
            startTime: requestData.startTime || requestData.time,
            endTime: requestData.endTime || '',
            hours: requestData.hours || 0,
            days: requestData.days || 1,

            // Guests
            guests: requestData.guestsCount,
            hasChildren: requestData.hasChildren,

            // Additional services
            services: (requestData.selectedServices || []).map(
                (service) => ({
                    name: service.title,
                    price: service.price,
                    unit: service.unit,
                })
            ),

            // Price breakdown
            baseTotal: requestData.baseTotal,
            servicesTotal: requestData.servicesTotal,
            serviceFee: requestData.serviceFee,
            total: requestData.total,

            // Payment information
            payment: {
                method: selectedPayment?.name || paymentMethod,
                status: requestData.paymentStatus,
                reference: requestData.id,
            },
        });

        if (!whatsappUrl) {
            throw new Error('WhatsApp URL was not generated');
        }

        window.location.assign(whatsappUrl);

    } catch (error) {
        console.error('WhatsApp submission failed:', error);

        setWhatsappError(
            text(
                'Could not prepare your WhatsApp message. Please try again.',
                'حدث خطأ أثناء تجهيز رسالة واتساب. حاول مرة أخرى.'
            )
        );
    } finally {
        setIsSendingWhatsApp(false);
    }
};

    return (
        <main
            dir={dir}
            className="min-h-[100svh] bg-[var(--bg-page)] px-4 pb-12 pt-28 text-[var(--text-primary)] sm:px-6 lg:px-8"
        >
            <div className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-6xl flex-col">
                {/* Header */}
                <header className="mb-8">
                    <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2E8BFF]">
                        <Anchor size={15} />
                        DAFFA / BOOKING
                    </div>

                    <h1 className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">
                        {pageTitle[step - 1]}
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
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
                                        active ? 'bg-[#093b77]' : 'bg-[var(--border-subtle)]'
                                    }`}
                                />
                                <div
                                    className={`mt-2 text-xs font-bold ${
                                        active ? 'text-[#005A9C] dark:text-[#F1FF39]' : 'text-[var(--text-secondary)]'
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
                                <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-6">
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
                                <div className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-sm">
                                    <div className="grid sm:grid-cols-[220px_1fr]">
                                        <img
                                            src={experience.images?.[0]}
                                            alt={getLocalized(experience.title, lang)}
                                            className="h-52 w-full object-cover sm:h-full"
                                        />

                                        <div className="p-5 sm:p-6 flex flex-col justify-between gap-4">
                                            <div>
                                                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                                    <span className="text-xs font-bold uppercase tracking-wider text-[#2E8BFF]">
                                                        {getLocalized(experience.destination, lang)}
                                                    </span>
                                                    <select
                                                        value={experience.id}
                                                        onChange={(e) => handleExperienceSelect(e.target.value)}
                                                        aria-label={text('Change experience', 'تغيير المركب')}
                                                        className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-bold text-[var(--text-primary)] outline-none focus:border-[#2E8BFF] cursor-pointer max-w-[200px]"
                                                    >
                                                        {experiences.map((item) => (
                                                            <option key={item.id} value={item.id}>
                                                                {getLocalized(item.title, lang)}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <h2 className="text-xl font-black text-[var(--text-primary)]">
                                                    {getLocalized(experience.title, lang)}
                                                </h2>
                                            </div>

                                            <div>
                                                <p className="text-xs text-[var(--text-secondary)]">
                                                    {text('Starting from', 'يبدأ السعر من')}
                                                </p>

                                                <p className="mt-1 text-lg font-black text-[var(--text-primary)]">
                                                    {formatMoney(experience.price, lang)}{' '}
                                                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                                                        {getPriceUnitLabel(experience.priceUnit, lang)}
                                                    </span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-default)] p-5 sm:grid-cols-2 lg:grid-cols-4">
                                        {/* Trip Date / Start Date */}
                                        <div>
                                            <label
                                                htmlFor="booking-start-date"
                                                className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]"
                                            >
                                                <CalendarDays className="text-[#2E8BFF]" size={15} />
                                                {isMultiDay
                                                    ? text('Start date', 'تاريخ البداية')
                                                    : text('Trip date', 'تاريخ الرحلة')}{' '}
                                                *
                                            </label>
                                            <input
                                                id="booking-start-date"
                                                type="date"
                                                min={toLocalDateInput(new Date())}
                                                value={toLocalDateInput(bookingDetails.start)}
                                                onChange={(e) => {
                                                    const newStart = e.target.value;
                                                    setBookingDetails((prev) => ({
                                                        ...prev,
                                                        start: newStart,
                                                        end: isMultiDay
                                                            ? prev.end && newStart && prev.end < newStart
                                                                ? newStart
                                                                : prev.end
                                                            : newStart,
                                                    }));
                                                    if (errors.date) {
                                                        setErrors((prev) => ({ ...prev, date: '' }));
                                                    }
                                                }}
                                                className={`w-full rounded-xl border bg-[var(--bg-elevated)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] outline-none transition focus:border-[#2E8BFF] ${
                                                    errors.date ? 'border-red-400' : 'border-[var(--border-default)]'
                                                }`}
                                            />
                                            {errors.date && (
                                                <p className="mt-1 text-[11px] font-medium text-red-500">
                                                    {errors.date}
                                                </p>
                                            )}
                                        </div>

                                        {/* End Date — ONLY shown for multi-day experiences */}
                                        {isMultiDay && (
                                            <div>
                                                <label
                                                    htmlFor="booking-end-date"
                                                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]"
                                                >
                                                    <CalendarDays className="text-[#2E8BFF]" size={15} />
                                                    {text('End date', 'تاريخ النهاية')}
                                                </label>
                                                <input
                                                    id="booking-end-date"
                                                    type="date"
                                                    min={toLocalDateInput(bookingDetails.start) || toLocalDateInput(new Date())}
                                                    value={toLocalDateInput(bookingDetails.end || bookingDetails.start)}
                                                    onChange={(e) =>
                                                        setBookingDetails((prev) => ({
                                                            ...prev,
                                                            end: e.target.value,
                                                        }))
                                                    }
                                                    className="w-full rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] outline-none transition focus:border-[#2E8BFF]"
                                                />
                                            </div>
                                        )}

                                        {/* Guests Stepper */}
                                        <div>
                                            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]">
                                                <Users className="text-[#2E8BFF]" size={15} />
                                                {text('Guests', 'الضيوف')}
                                            </span>
                                            <div className="flex items-center justify-between rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] px-2 py-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setBookingDetails((prev) => ({
                                                            ...prev,
                                                            guests: Math.max(1, prev.guests - 1),
                                                        }))
                                                    }
                                                    disabled={bookingDetails.guests <= 1}
                                                    aria-label={text('Decrease guests', 'تقليل الضيوف')}
                                                    className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:bg-[#005A9C] hover:text-white disabled:opacity-35 cursor-pointer"
                                                >
                                                    <Minus size={13} />
                                                </button>
                                                <span className="text-sm font-black text-[var(--text-primary)]">
                                                    {bookingDetails.guests}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setBookingDetails((prev) => ({
                                                            ...prev,
                                                            guests: Math.min(
                                                                experience?.capacity || 30,
                                                                prev.guests + 1
                                                            ),
                                                        }))
                                                    }
                                                    disabled={bookingDetails.guests >= (experience?.capacity || 30)}
                                                    aria-label={text('Increase guests', 'زيادة الضيوف')}
                                                    className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:bg-[#005A9C] hover:text-white disabled:opacity-35 cursor-pointer"
                                                >
                                                    <Plus size={13} />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Start Time / Trip Slot */}
                                        <div>
                                            <label
                                                htmlFor="booking-time"
                                                className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]"
                                            >
                                                <Clock3 className="text-[#2E8BFF]" size={15} />
                                                {isHourly
                                                    ? text('Start time', 'وقت البداية')
                                                    : text('Trip slot / start time', 'موعد الرحلة / وقت البدء')}{' '}
                                                *
                                            </label>
                                            <select
                                                id="booking-time"
                                                value={bookingDetails.time}
                                                onChange={(e) => {
                                                    setBookingDetails((prev) => ({
                                                        ...prev,
                                                        time: e.target.value,
                                                    }));
                                                    if (errors.time) {
                                                        setErrors((prev) => ({ ...prev, time: '' }));
                                                    }
                                                }}
                                                className={`w-full rounded-xl border bg-[var(--bg-elevated)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] outline-none transition focus:border-[#2E8BFF] cursor-pointer ${
                                                    errors.time ? 'border-red-400' : 'border-[var(--border-default)]'
                                                }`}
                                            >
                                                <option value="">
                                                    {text('Select time', 'اختر الوقت')}
                                                </option>
                                                {bookingDetails.time &&
                                                    !DEPARTURE_SLOTS.includes(bookingDetails.time) && (
                                                        <option value={bookingDetails.time}>
                                                            {bookingDetails.time}
                                                        </option>
                                                    )}
                                                {DEPARTURE_SLOTS.map((slot) => (
                                                    <option key={slot} value={slot}>
                                                        {slot}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* End Time — ONLY shown for hourly bookings */}
                                        {isHourly && (
                                            <div>
                                                <label
                                                    htmlFor="booking-end-time"
                                                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)]"
                                                >
                                                    <Clock3 className="text-[#2E8BFF]" size={15} />
                                                    {text('End time', 'وقت النهاية')} *
                                                </label>
                                                <select
                                                    id="booking-end-time"
                                                    value={bookingDetails.endTime}
                                                    onChange={(e) => {
                                                        setBookingDetails((prev) => ({
                                                            ...prev,
                                                            endTime: e.target.value,
                                                        }));
                                                        if (errors.time) {
                                                            setErrors((prev) => ({ ...prev, time: '' }));
                                                        }
                                                    }}
                                                    className={`w-full rounded-xl border bg-[var(--bg-elevated)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] outline-none transition focus:border-[#2E8BFF] cursor-pointer ${
                                                        errors.time || hours <= 0
                                                            ? 'border-red-400'
                                                            : 'border-[var(--border-default)]'
                                                    }`}
                                                >
                                                    <option value="">
                                                        {text('Select time', 'اختر الوقت')}
                                                    </option>
                                                    {bookingDetails.endTime &&
                                                        !END_TIME_SLOTS.includes(bookingDetails.endTime) && (
                                                            <option value={bookingDetails.endTime}>
                                                                {bookingDetails.endTime}
                                                            </option>
                                                        )}
                                                    {END_TIME_SLOTS.map((slot) => (
                                                        <option key={slot} value={slot}>
                                                            {slot}
                                                        </option>
                                                    ))}
                                                </select>
                                                {hours <= 0 ? (
                                                    <p className="mt-1 text-[11px] font-medium text-red-500">
                                                        {text(
                                                            'End time must be after start time',
                                                            'وقت النهاية يجب أن يكون بعد وقت البداية'
                                                        )}
                                                    </p>
                                                ) : (
                                                    <p className="mt-1 text-[11px] font-semibold text-[#005A9C] dark:text-[#F1FF39]">
                                                        {text(`Duration: ${hours} hr(s)`, `المدة: ${hours} ساعة`)}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {experience && (
                                <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 sm:p-6">
                                    <h3 className="mb-4 flex items-center gap-2 font-black text-[#005A9C] dark:text-[#F1FF39]">
                                        <ShieldCheck size={19} />
                                        {text('Additional selections', 'الاختيارات الإضافية')}
                                    </h3>

                                    <div className="flex flex-wrap items-center gap-2.5">
                                        <span className="rounded-full bg-[#2E8BFF]/15 px-3.5 py-2 text-xs font-bold text-[#005A9C] dark:text-[#2E8BFF]">
                                            {isHourly
                                                ? `${hours} ${text('hour(s)', 'ساعة')}`
                                                : isMultiDay
                                                  ? `${days} ${text('day(s)', 'يوم')}`
                                                  : text('Single-day trip', 'رحلة يوم واحد')}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setBookingDetails((prev) => ({
                                                    ...prev,
                                                    children: !prev.children,
                                                }))
                                            }
                                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                                                bookingDetails.children
                                                    ? 'border-[#005A9C] dark:border-[#F1FF39] bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C]'
                                                    : 'border-[var(--border-default)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[#2E8BFF]'
                                            }`}
                                        >
                                            {bookingDetails.children && <Check size={13} />}
                                            {bookingDetails.children
                                                ? text('Children included', 'يوجد أطفال')
                                                : text('Adults only (tap to include children)', 'بالغون فقط (اضغط لإضافة أطفال)')}
                                        </button>
                                    </div>

                                    <div className="mt-5 border-t border-[var(--border-default)] pt-4">
                                        <p className="mb-3 text-xs font-bold text-[var(--text-secondary)]">
                                            {text('Additional services (click to toggle)', 'الخدمات الإضافية (اضغط للاختيار)')}
                                        </p>

                                        {(experience.services || []).length > 0 ? (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {experience.services.map((service) => {
                                                    const isSelected = bookingDetails.services.includes(
                                                        String(service.id)
                                                    );
                                                    const computedPrice = calculateServicePrice(service, {
                                                        guests: bookingDetails.guests,
                                                        hours: isHourly ? Math.max(hours, 1) : 1,
                                                        days,
                                                    });

                                                    return (
                                                        <button
                                                            key={service.id}
                                                            type="button"
                                                            onClick={() => toggleService(service.id)}
                                                            className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-start transition cursor-pointer ${
                                                                isSelected
                                                                    ? 'border-[#005A9C] dark:border-[#F1FF39] bg-[#005A9C]/10 dark:bg-[#F1FF39]/10'
                                                                    : 'border-[var(--border-default)] bg-[var(--bg-elevated)] hover:border-[#2E8BFF]'
                                                            }`}
                                                        >
                                                            <div className="flex items-center gap-2.5 min-w-0">
                                                                <span
                                                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                                                        isSelected
                                                                            ? 'border-[#005A9C] dark:border-[#F1FF39] bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C]'
                                                                            : 'border-[var(--border-default)]'
                                                                    }`}
                                                                >
                                                                    {isSelected && <Check size={12} strokeWidth={3} />}
                                                                </span>
                                                                <div className="min-w-0">
                                                                    <span className="block truncate text-xs font-bold text-[var(--text-primary)]">
                                                                        {getLocalized(service.title || service.name, lang)}
                                                                    </span>
                                                                    <span className="block text-[10px] text-[var(--text-secondary)]">
                                                                        {formatMoney(service.price, lang)} {currency} / {getServiceUnitLabel(service, lang)}
                                                                    </span>
                                                                </div>
                                                            </div>

                                                            <span className="shrink-0 text-xs font-black text-[#005A9C] dark:text-[#F1FF39]">
                                                                +{formatMoney(computedPrice, lang)} {currency}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-[var(--text-secondary)]">
                                                {text('No extra services available for this boat.', 'لا توجد خدمات إضافية متاحة لهذا المركب.')}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Price summary */}
                        <aside className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
                            <h3 className="mb-5 text-lg font-black text-[#005A9C] dark:text-[#F1FF39]">
                                {text('Price summary', 'ملخص التكلفة')}
                            </h3>

                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between gap-3">
                                    <div>
                                        <span className="text-[var(--text-secondary)] block">
                                            {text('Trip price', 'سعر الرحلة')}
                                        </span>
                                        {experience && (
                                            <span className="text-[11px] text-[var(--text-muted)]">
                                                {isHourly
                                                    ? `${formatMoney(experience.price, lang)} × ${hours} ${text('hr(s)', 'ساعة')} × ${bookingDetails.guests} ${text('guests', 'أفراد')}`
                                                    : isPerPerson
                                                      ? `${formatMoney(experience.price, lang)} × ${bookingDetails.guests} ${text('guests', 'أفراد')}`
                                                      : `${formatMoney(experience.price, lang)} × ${days} ${text('day(s)', 'يوم')}`}
                                            </span>
                                        )}
                                    </div>
                                    <strong>{formatMoney(baseTotal, lang)} {currency}</strong>
                                </div>

                                <div className="flex justify-between gap-3">
                                    <span className="text-[var(--text-secondary)]">
                                        {text('Additional services', 'الخدمات الإضافية')}
                                    </span>
                                    <strong>{formatMoney(servicesTotal, lang)} {currency}</strong>
                                </div>

                                {serviceFee > 0 && (
                                    <div className="flex justify-between gap-3">
                                        <span className="text-[var(--text-secondary)]">
                                            {text('Service fee', 'رسوم الخدمة')}
                                        </span>
                                        <strong>{formatMoney(serviceFee, lang)} {currency}</strong>
                                    </div>
                                )}

                                <div className="border-t border-dashed border-[var(--border-default)] pt-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-bold">
                                            {text('Estimated total', 'الإجمالي التقديري')}
                                        </span>
                                        <strong className="text-xl font-black text-[var(--text-primary)]">
                                            {formatMoney(total, lang)} {currency}
                                        </strong>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 rounded-xl bg-[#005A9C]/10 dark:bg-[#2E8BFF]/15 p-3 text-xs leading-6 text-[#005A9C] dark:text-[#F1FF39]">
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
                                onClick={handleStep1Continue}
                                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F1FF39] px-5 py-3.5 text-sm font-bold text-[#0A192F] transition hover:bg-[#E4F51D] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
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
                            className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-8"
                        >
                            <h2 className="mb-1 text-xl font-black text-[var(--text-primary)]">
                                {text('Contact information', 'بيانات التواصل')}
                            </h2>

                            <p className="mb-7 text-sm text-[var(--text-secondary)]">
                                {text(
                                    'Please provide accurate details so our team can contact you.',
                                    'تأكد من إدخال بيانات صحيحة حتى يتمكن فريقنا من التواصل معك.'
                                )}
                            </p>

                            <div className="space-y-5">
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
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
                                        <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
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
                                        <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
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
                                    <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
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
                                    className="rounded-xl border border-[var(--border-default)] px-6 py-3 text-sm font-bold text-[var(--text-secondary)] transition hover:bg-[var(--bg-elevated)]"
                                >
                                    {text('Back to trip details', 'العودة لتفاصيل الرحلة')}
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-[#005A9C] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#004273] disabled:opacity-60 cursor-pointer"
                                >
                                    {isSubmitting
                                        ? text('Submitting...', 'جارٍ الإرسال...')
                                        : text('Create booking request', 'إرسال طلب الحجز')}
                                    <ArrowIcon size={17} />
                                </button>
                            </div>
                        </form>

                        <aside className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
                            <h3 className="mb-4 font-black text-[#005A9C] dark:text-[#F1FF39]">
                                {text('Your trip', 'رحلتك')}
                            </h3>

                            <p className="font-bold">
                                {getLocalized(experience?.title, lang)}
                            </p>

                            <p className="mt-1 text-xs text-[var(--text-secondary)]">
                                <MapPin size={13} className="me-1 inline" />
                                {getLocalized(experience?.destination, lang)}
                            </p>

                            <div className="my-5 space-y-3 border-y border-[var(--border-subtle)] py-4 text-sm">
                                <div className="flex justify-between gap-3">
                                    <span className="text-[var(--text-secondary)]">{text('Date', 'التاريخ')}</span>
                                    <strong>{formatDate(bookingDetails.start, lang)}</strong>
                                </div>

                                <div className="flex justify-between gap-3">
                                    <span className="text-[var(--text-secondary)]">{text('Guests', 'الضيوف')}</span>
                                    <strong>{bookingDetails.guests}</strong>
                                </div>

                                <div className="flex justify-between gap-3">
                                    <span className="text-[var(--text-secondary)]">{text('Duration', 'المدة')}</span>
                                    <strong>
                                        {isHourly
                                            ? `${hours} ${text('hour(s)', 'ساعة')}`
                                            : isMultiDay
                                              ? `${days} ${text('day(s)', 'يوم')}`
                                              : text('Single-day trip', 'رحلة يوم واحد')}
                                    </strong>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold">
                                    {text('Total', 'الإجمالي')}
                                </span>
                                <strong className="text-xl font-black text-[var(--text-primary)]">
                                    {formatMoney(total, lang)} {currency}
                                </strong>
                            </div>
                        </aside>
                    </section>
                )}

                {/* STEP 3: RECEIPT & PAYMENT */}
                {step === 3 && submittedRequest && (
                    <section className="grid flex-1 items-start gap-6 lg:grid-cols-[1fr_0.85fr]">
                        <div className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-sm">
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
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[var(--border-default)] pb-5">
                                    <div>
                                        <p className="text-xs text-[var(--text-secondary)]">
                                            {text('Booking reference', 'رقم الطلب')}
                                        </p>
                                        <p className="mt-1 font-mono text-lg font-black tracking-wide text-[#005A9C] dark:text-[#F1FF39]">
                                            {submittedRequest.id}
                                        </p>
                                    </div>

                                    <FileText className="text-[#005A9C] dark:text-[#F1FF39]" size={25} />
                                </div>

                                <div>
                                    <h3 className="mb-4 text-sm font-black text-[#005A9C] dark:text-[#F1FF39]">
                                        {text('Trip information', 'تفاصيل الرحلة')}
                                    </h3>

                                    <p className="font-bold">
                                        {submittedRequest.experienceTitle}
                                    </p>

                                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                                        {submittedRequest.destination}
                                    </p>

                                    <div className="mt-4 grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-[var(--text-secondary)]">
                                                {submittedRequest.priceUnit === 'perDay'
                                                    ? text('Start date', 'تاريخ البداية')
                                                    : text('Trip date', 'تاريخ الرحلة')}
                                            </p>
                                            <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                                                {formatDate(submittedRequest.startDate, lang)}
                                            </p>
                                        </div>

                                        {submittedRequest.priceUnit === 'perDay' && (
                                            <div>
                                                <p className="text-xs text-[var(--text-secondary)]">{text('End date', 'تاريخ النهاية')}</p>
                                                <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                                                    {formatDate(submittedRequest.endDate, lang)}
                                                </p>
                                            </div>
                                        )}

                                        <div>
                                            <p className="text-xs text-[var(--text-secondary)]">{text('Guests', 'الضيوف')}</p>
                                            <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                                                {submittedRequest.guestsCount}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-[var(--text-secondary)]">
                                                {submittedRequest.endTime
                                                    ? text('Time & Duration', 'الوقت والمدة')
                                                    : text('Departure time', 'وقت الرحلة')}
                                            </p>
                                            <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                                                {submittedRequest.endTime
                                                    ? `${submittedRequest.startTime || submittedRequest.time} → ${submittedRequest.endTime} (${submittedRequest.hours} ${text('hr', 'ساعة')})`
                                                    : submittedRequest.time || '—'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-[var(--border-subtle)] pt-5">
                                    <h3 className="mb-4 text-sm font-black text-[#005A9C] dark:text-[#F1FF39]">
                                        {text('Customer information', 'بيانات العميل')}
                                    </h3>

                                    <div className="space-y-2 text-sm">
                                        <p><span className="text-[var(--text-secondary)]">{text('Name:', 'الاسم:')}</span> {submittedRequest.fullName}</p>
                                        <p><span className="text-[var(--text-secondary)]">{text('Phone:', 'الهاتف:')}</span> {submittedRequest.phone}</p>
                                        <p><span className="text-[var(--text-secondary)]">{text('Email:', 'البريد:')}</span> {submittedRequest.email}</p>
                                    </div>
                                </div>

                                <div className="border-t border-[var(--border-subtle)] pt-5">
                                    <h3 className="mb-4 text-sm font-black text-[#005A9C] dark:text-[#F1FF39]">
                                        {text('Payment breakdown', 'تفاصيل التكلفة')}
                                    </h3>

                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-[var(--text-secondary)]">{text('Trip price', 'سعر الرحلة')}</span>
                                            <strong>{formatMoney(submittedRequest.baseTotal, lang)} {currency}</strong>
                                        </div>

                                        <div className="flex justify-between">
                                            <span className="text-[var(--text-secondary)]">{text('Additional services', 'الخدمات الإضافية')}</span>
                                            <strong>{formatMoney(submittedRequest.servicesTotal, lang)} {currency}</strong>
                                        </div>

                                        {submittedRequest.serviceFee > 0 && (
                                            <div className="flex justify-between">
                                                <span className="text-[var(--text-secondary)]">{text('Service fee', 'رسوم الخدمة')}</span>
                                                <strong>{formatMoney(submittedRequest.serviceFee, lang)} {currency}</strong>
                                            </div>
                                        )}

                                        <div className="flex justify-between border-t border-dashed border-[var(--border-default)] pt-4 text-base">
                                            <strong>{text('Total amount', 'الإجمالي')}</strong>
                                            <strong className="text-xl font-black text-[var(--text-primary)]">
                                                {formatMoney(submittedRequest.total, lang)} {currency}
                                            </strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment methods */}
                        <aside className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#005A9C]/10 dark:bg-[#2E8BFF]/15 text-[#005A9C] dark:text-[#F1FF39]">
                                    <CreditCard size={20} />
                                </div>

                                <div>
                                    <h3 className="font-black text-[#005A9C] dark:text-[#F1FF39]">
                                        {text('Payment method', 'طريقة الدفع')}
                                    </h3>
                                    <p className="text-xs text-[var(--text-secondary)]">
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
                                                ? 'border-[#005A9C] dark:border-[#F1FF39] bg-[#005A9C]/10 dark:bg-[#2E8BFF]/15 ring-1 ring-[#005A9C] dark:ring-[#F1FF39]'
                                                : 'border-[var(--border-default)] hover:border-[var(--border-default)]'
                                        }`}
                                    >
                                        <div>
                                            <p className="text-sm font-black text-[var(--text-primary)]">
                                                {method.name}
                                            </p>
                                            <p className="mt-1 text-xs text-[var(--text-secondary)]">
                                                {method.id === 'vodafoneCash'
                                                    ? text('Mobile wallet', 'محفظة إلكترونية')
                                                    : text('Instant bank transfer', 'تحويل بنكي فوري')}
                                            </p>
                                        </div>

                                        <span
                                            className={`h-4 w-4 rounded-full border-2 ${
                                                paymentMethod === method.id
                                                    ? 'border-[#005A9C] dark:border-[#F1FF39] bg-[#093b77] ring-2 ring-white'
                                                    : 'border-[var(--border-default)]'
                                            }`}
                                        />
                                    </button>
                                ))}
                            </div>

                            <div className="mt-5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-4">
                                <p className="text-xs font-bold text-[var(--text-secondary)]">
                                    {text('Transfer to this account', 'حوّل إلى الحساب التالي')}
                                </p>

                                <div className="mt-3 flex items-center justify-between gap-3">
                                    <span
                                        dir="ltr"
                                        className="break-all font-mono text-lg font-black text-[#005A9C] dark:text-[#F1FF39]"
                                    >
                                        {selectedPayment.account}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={copyPaymentAccount}
                                        aria-label={text('Copy account', 'نسخ الحساب')}
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] bg-white text-[#005A9C] dark:text-[#F1FF39] transition hover:bg-[#005A9C]/10 dark:bg-[#2E8BFF]/15"
                                    >
                                        <Copy size={16} />
                                    </button>
                                </div>

                                <p className="mt-3 text-xs leading-6 text-[var(--text-secondary)]">
                                    {selectedPayment.description}
                                </p>
                            </div>

                            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
                                <strong className="mb-1 block">
                                    {text('Test payment details', 'بيانات دفع تجريبية')}
                                </strong>
                                {PAYMENT_NOTICE[lang] || PAYMENT_NOTICE.en}
                            </div>

                            <div className="mt-5 rounded-xl bg-[#005A9C]/10 dark:bg-[#2E8BFF]/15 p-4 text-xs leading-6 text-[#005A9C] dark:text-[#F1FF39]">
                                <div className="mb-1 flex items-center gap-2 font-black">
                                    <ShieldCheck size={16} />
                                    {text('Payment confirmation', 'تأكيد الدفع')}
                                </div>

                                {text(
                                    'Your payment status remains pending until the transfer is checked by the DAFFA team. Selecting a method does not confirm payment.',
                                    'ستظل حالة الدفع معلّقة حتى يراجع فريق دَفّة التحويل. اختيار وسيلة الدفع لا يعني تأكيد الدفع.'
                                )}
                            </div>
                                {whatsappError && (
    <p className="mt-3 text-xs font-medium text-red-500">
        {whatsappError}
    </p>
)}

<button
    type="button"
    onClick={handleSendToWhatsApp}
    disabled={isSendingWhatsApp}
    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#1DA851] disabled:cursor-not-allowed disabled:opacity-60"
>
    {isSendingWhatsApp
        ? text('Preparing message...', 'جارٍ تجهيز الرسالة...')
        : text('Send booking details via WhatsApp', 'إرسال تفاصيل الحجز عبر واتساب')}

    <MessageSquare size={18} />
</button>
                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className="mt-6 w-full rounded-xl bg-[#093b77] px-5 py-3.5 text-sm font-bold text-[#FFFFFF] transition hover:bg-[#062d5d]"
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
