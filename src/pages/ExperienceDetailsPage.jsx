import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { experienceService } from '../services/experienceService';
import { Button } from '../components/ui/Button';
import {
    Star,
    Check,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    User,
    Minus,
    Plus,
    Info,
    Clock,
    X
} from 'lucide-react';

import {
    SERVICE_FEE_RATE,
    calculateHours,
    calculateBasePrice,
    calculateServicePrice,
    getPriceUnitLabel,
    getShortUnitLabel,
    getServiceUnitLabel
} from '../utils/pricing';
import { generateMockReviews } from '../utils/mockReviews';

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const NAVY = '#093b77';

const Stars = ({ value = 0, size = 'w-4 h-4' }) => (
    <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(n => (
            <Star
                key={n}
                className={`${size} ${n <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`}
            />
        ))}
    </div>
);

const SectionTitle = ({ children }) => (
    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] mb-4">{children}</h2>
);

const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a, b) => a && b && a.getTime() === b.getTime();

/* ------------------------------------------------------------------ */
/* Booking calendar (range selection, past days disabled)              */
/* ------------------------------------------------------------------ */

const BookingCalendar = ({ lang, range, onChange, multiDay = false }) => {
    const today = startOfDay(new Date());
    const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

    const monthLabel = cursor.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
        month: 'long',
        year: 'numeric'
    });

    const weekdays = lang === 'ar'
        ? ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج']
        : ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

    const cells = useMemo(() => {
        const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
        // Monday-first grid
        const offset = (first.getDay() + 6) % 7;
        const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
        const list = Array(offset).fill(null);
        for (let d = 1; d <= daysInMonth; d++) {
            list.push(new Date(cursor.getFullYear(), cursor.getMonth(), d));
        }
        return list;
    }, [cursor]);

    const canGoPrev =
        cursor.getFullYear() > today.getFullYear() ||
        cursor.getMonth() > today.getMonth();

    const handlePick = day => {
        if (!multiDay) {
            onChange({ start: day, end: null });
            return;
        }
        const { start, end } = range;
        if (!start || (start && end)) {
            onChange({ start: day, end: null });
        } else if (day < start) {
            onChange({ start: day, end: null });
        } else {
            onChange({ start, end: day });
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-3">
                <button
                    type="button"
                    disabled={!canGoPrev}
                    onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
                    className="p-1 text-[var(--text-secondary)] disabled:opacity-30 cursor-pointer disabled:cursor-default rtl:rotate-180"
                    aria-label="Previous month"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm font-bold text-[var(--text-primary)]">{monthLabel}</span>
                <button
                    type="button"
                    onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
                    className="p-1 text-[var(--text-secondary)] cursor-pointer rtl:rotate-180"
                    aria-label="Next month"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-7 text-center text-[11px] text-[var(--text-secondary)] mb-1">
                {weekdays.map(w => <span key={w} className="py-1">{w}</span>)}
            </div>

            <div className="grid grid-cols-7 gap-y-1 text-center text-sm">
                {cells.map((day, i) => {
                    if (!day) return <span key={`e${i}`} />;
                    const disabled = day < today;
                    const isStart = sameDay(day, range.start);
                    const isEnd = sameDay(day, range.end);
                    const inRange = range.start && range.end && day > range.start && day < range.end;
                    return (
                        <button
                            key={day.toISOString()}
                            type="button"
                            disabled={disabled}
                            onClick={() => handlePick(day)}
                            className={[
                                'h-8 text-[13px] transition-colors',
                                disabled ? 'text-[var(--text-muted)] cursor-default' : 'text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-elevated)]',
                                inRange ? 'bg-[#005A9C]/10 dark:bg-[#2E8BFF]/20 text-[#005A9C] dark:text-[#F1FF39]' : '',
                                isStart || isEnd ? '!bg-[#093b77] !text-white font-bold rounded-md' : ''
                            ].join(' ')}
                        >
                            {day.getDate()}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export const ExperienceDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t, lang, dir } = useLanguage();
    const tr = (en, ar) => (lang === 'ar' ? ar : en);

    const [experience, setExperience] = useState(null);
    const [loading, setLoading] = useState(true);
    const [relatedExperiences, setRelatedExperiences] = useState([]);
    const [lightboxIndex, setLightboxIndex] = useState(null);

    // booking state
    const [mode, setMode] = useState('booking'); // 'booking' | 'custom'
    const [range, setRange] = useState({ start: null, end: null });
    const [bookingError, setBookingError] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const bookingCardRef = useRef(null);
    const [startTime, setStartTime] = useState('10:00');
    const [endTime, setEndTime] = useState('12:00');
    const [guests, setGuests] = useState(2);
    const [hasChildren, setHasChildren] = useState(false);
    const [selectedServices, setSelectedServices] = useState([]);


    useEffect(() => {
    let cancelled = false;

    const fetchExp = async () => {
        setLoading(true);
        setExperience(null);

        try {
            const data = await experienceService.getById(id);

            if (cancelled) return;

            if (data) {
                setExperience(data);
                setRange({ start: null, end: null });
                setSelectedServices([]);
                setStartTime('10:00');
                setEndTime(data.priceUnit === 'perHour' ? '12:00' : '');

                const related = await experienceService.getByCategory(data.category);

                if (!cancelled) {
                    setRelatedExperiences(
                        related.filter(r => r.id !== data.id).slice(0, 6)
                    );
                }
            } else {
                setRelatedExperiences([]);
            }
        } catch (error) {
            console.error('Failed to load experience:', error);

            if (!cancelled) {
                setExperience(null);
                setRelatedExperiences([]);
            }
        } finally {
            if (!cancelled) {
                setLoading(false);
            }
        }
    };

    fetchExp();

    return () => {
        cancelled = true;
    };
}, [id]);
    // useEffect(() => {
    //     window.scrollTo(0, 0);
    //     const fetchExp = async () => {
    //         setLoading(true);
    //         const data = await experienceService.getById(id);
    //         if (data) {
    //             setExperience(data);
    //             setRange({ start: null, end: null });
    //             setSelectedServices([]);
    //             setStartTime('10:00');
    //             setEndTime(data.priceUnit === 'perHour' ? '12:00' : '');
    //             const related = await experienceService.getByCategory(data.category);
    //             setRelatedExperiences(related.filter(r => r.id !== data.id).slice(0, 6));
    //         }
    //         setLoading(false);
    //     };
    //     fetchExp();
    // }, [id]);

    const handleWriteReview = () => {
    const phoneNumber = '201009890872';

    const message = `
السلام عليكم،
حابب أكتب تقييم عن الرحلة التالية:

اسم الرحلة: ${experience.title[lang]}
نوع الرحلة: ${experience.categoryLabel?.[lang] || experience.category}
اسم المالك: ${ownerName}
السعر: ${experience.price?.toLocaleString()} ${t('common.currency')}

تقييمي للرحلة:
التقييم: 
التعليق: 

شكراً لكم 
    `.trim();

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
};

    /* ---------- derived values ---------- */

    const isHourly = experience?.priceUnit === 'perHour';
    const isPerPerson = experience?.priceUnit === 'perPerson';
    const isMultiDay = Boolean(experience?.supportsMultiDay || experience?.priceUnit === 'perDay');

    const hours = useMemo(() => {
        if (!isHourly) return 0;
        return calculateHours(startTime, endTime);
    }, [isHourly, startTime, endTime]);

    const days = useMemo(() => {
        if (!range.start) return 1;
        if (!isMultiDay || !range.end) return 1;
        return Math.max(1, Math.round((range.end - range.start) / 86400000) + 1);
    }, [range, isMultiDay]);

    const services = experience?.services || [];

    const servicesTotal = useMemo(
        () =>
            services
                .filter(s => selectedServices.includes(s.id))
                .reduce(
                    (sum, s) =>
                        sum +
                        calculateServicePrice(s, {
                            guests,
                            hours: isHourly ? Math.max(hours, 1) : 1,
                            days,
                        }),
                    0
                ),
        [services, selectedServices, guests, hours, days, isHourly]
    );

    const baseTotal = useMemo(() => {
        if (!experience) return 0;
        return calculateBasePrice({
            price: experience.price,
            priceUnit: experience.priceUnit,
            guests,
            hours: isHourly ? hours : 1,
            days,
        });
    }, [experience, guests, hours, days, isHourly]);

    const serviceFee = Math.round((baseTotal + servicesTotal) * SERVICE_FEE_RATE);
    const total = baseTotal + servicesTotal + serviceFee;

    const toggleService = sid =>
        setSelectedServices(prev => (prev.includes(sid) ? prev.filter(x => x !== sid) : [...prev, sid]));

    const showBookingError = (message) => {
        setBookingError(true);
        setToastMessage(message);

        // Restart shake animation
        if (bookingCardRef.current) {
            bookingCardRef.current.style.animation = 'none';
            void bookingCardRef.current.offsetWidth;
            bookingCardRef.current.style.animation =
                'booking-shake 0.35s ease-in-out';
        }
    };

    useEffect(() => {
        if (!toastMessage) return;

        const timer = setTimeout(() => {
            setToastMessage('');
        }, 3000);

        return () => clearTimeout(timer);
    }, [toastMessage]);

    useEffect(() => {
        if (range.start && startTime && (!isHourly || hours > 0)) {
            setBookingError(false);
        }
    }, [range.start, startTime, isHourly, hours]);

    const handleRequest = () => {
        if (!range.start) {
            showBookingError(
                tr(
                    'Please select your booking date first.',
                    'من فضلك اختر يوم الحجز أولاً.'
                )
            );
            return;
        }

        if (!startTime) {
            showBookingError(
                tr(
                    'Please select your booking start time.',
                    'من فضلك اختر ساعة بدء الرحلة.'
                )
            );
            return;
        }

        if (isHourly && (!endTime || hours <= 0)) {
            showBookingError(
                tr(
                    'End time must be after start time.',
                    'يجب أن يكون وقت النهاية بعد وقت البداية.'
                )
            );
            return;
        }

        setBookingError(false);
        setToastMessage('');

        const params = new URLSearchParams({
            start: range.start.toISOString(),
            end: (isMultiDay && range.end ? range.end : range.start).toISOString(),
            guests: String(guests),
            children: String(hasChildren),
            time: startTime,
            services: selectedServices.join(',')
        });

        if (isHourly) {
            params.set('endTime', endTime);
            params.set('hours', String(hours));
        }

        navigate(`/booking/${experience.id}?${params.toString()}`);
    };

    const mockReviewData = useMemo(() => {
    if (!experience) {
        return { reviews: [], breakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };
    }

    return generateMockReviews(
        String(experience.id),
        experience.rating || 0,
        experience.reviewCount || 0,
        lang
    );
}, [experience, lang]);

// const rating = experience.rating || 0;
// const reviewCount = experience.reviewCount || 0;

// // Use actual reviews if available, otherwise generated mock reviews
// const reviews = experience.reviews?.length
//     ? experience.reviews
//     : mockReviewData.reviews;

// // Star distribution
// const breakdown = [5, 4, 3, 2, 1].map(star => ({
//     star,
//     count: mockReviewData.breakdown[star] || 0
// }));
const rating = experience?.rating || 0;
const reviewCount = experience?.reviewCount || 0;

// Use actual reviews if available, otherwise generated mock reviews
const reviews = experience?.reviews?.length
    ? experience.reviews
    : mockReviewData.reviews;

// Star distribution
const breakdown = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: mockReviewData.breakdown[star] || 0
}));

    /* ---------- loading / not found ---------- */

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex items-center justify-center text-[var(--text-secondary)] font-bold">
                {t('common.loading')}
            </div>
        );
    }

    if (!experience) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-2xl font-black text-[var(--text-primary)] mb-3">
                    {tr('Experience Not Found', 'التجربة غير موجودة أو تم نقلها')}
                </h2>
                <Button to="/experiences" variant="primary">
                    {t('common.backToHome')}
                </Button>
            </div>
        );
    }

    const images = experience.images || [];
    const gallery = images.slice(0, 5);
    const extraCount = Math.max(images.length - 5, 0);
    const owner = experience.owner || {};
    const ownerName = owner.name || experience.title[lang];
    const ownerAvatar = owner.avatar;
    

    const goodToKnow = experience.goodToKnow?.[lang] || [
        tr('Please arrive at the departure point at least 15 minutes before the scheduled time.', 'برجاء الحضور إلى نقطة الانطلاق قبل الموعد بـ 15 دقيقة على الأقل.'),
        tr('Life jackets and safety equipment are provided on board for all guests.', 'سترات النجاة ومعدات السلامة متوفرة على المركب لجميع الضيوف.'),
        tr('Children under 12 must be accompanied by an adult at all times.', 'يجب أن يكون الأطفال دون 12 سنة برفقة شخص بالغ طوال الوقت.'),
        tr('The trip may be rescheduled due to unfavorable weather conditions for your safety.', 'قد يتم تغيير موعد الرحلة بسبب الأحوال الجوية حفاظًا على سلامتك.'),
        tr('Any damage to the boat or equipment during the rental period is the responsibility of the renter.', 'أي ضرر يلحق بالمركب أو المعدات أثناء فترة الإيجار يتحمله المستأجر.')
    ];

    const cancellation = [
        {
            title: tr('Free cancellation up to 48 hours before the trip', 'إلغاء مجاني حتى 48 ساعة قبل الرحلة'),
            note: tr('Full refund will be issued to your original payment method.', 'سيتم رد المبلغ كاملاً بنفس وسيلة الدفع الأصلية.')
        },
        {
            title: tr('Cancellation within 24–48 hours', 'الإلغاء قبل 24–48 ساعة'),
            note: tr('50% of the total amount will be refunded.', 'سيتم رد 50% من إجمالي المبلغ.')
        },
        {
            title: tr('Cancellation within less than 24 hours', 'الإلغاء قبل أقل من 24 ساعة'),
            note: tr('No refund will be issued for last-minute cancellations.', 'لا يتم رد أي مبلغ في حالة الإلغاء في اللحظات الأخيرة.')
        },
        {
            title: tr('No-show policy', 'سياسة عدم الحضور'),
            note: tr('If you do not show up for the trip without prior notice, no refund will be provided.', 'في حال عدم الحضور دون إخطار مسبق لن يتم رد أي مبلغ.')
        }
    ];

    const specs = [
        [tr('Maximum Capacity', 'السعة القصوى'), `${experience.capacity ?? '-'} ${tr('Guests', 'ضيف')}`],
        [tr('Sleeping Capacity', 'سعة النوم'), `${experience.sleepingCapacity ?? '-'} ${tr('Guests', 'ضيف')}`],
        [tr('Price', 'السعر'), `${experience.price?.toLocaleString()} ${getPriceUnitLabel(experience.priceUnit, lang)}`],
        [tr('Categories', 'التصنيف'), experience.typeLabel?.[lang] || experience.categoryLabel?.[lang] || experience.category],
        [tr('Owner', 'المالك'), ownerName]
    ];

    return (
        <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
            {toastMessage && (
                <div
                    key={toastMessage}
                    role="alert"
                    className="fixed top-24 right-4 z-[200] max-w-[calc(100%-2rem)] sm:max-w-sm
                   flex items-center gap-3 p-4
                   bg-[var(--bg-surface)] border border-red-400/40 rounded-xl
                   shadow-lg shadow-red-900/10
                   animate-in fade-in slide-in-from-top-3 duration-200"
                >
                    <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                        <Info className="w-4 h-4 text-red-600" />
                    </div>

                    <p className="text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                        {toastMessage}
                    </p>

                    <button
                        type="button"
                        onClick={() => setToastMessage('')}
                        className="ms-auto text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        aria-label="Close notification"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}
            {/* ===================== Hero banner ===================== */}
            {/* ===================== Hero banner ===================== */}
            <section className="relative isolate min-h-[280px] sm:min-h-[340px] lg:min-h-[380px] overflow-hidden flex items-center">
                {/* Background Image */}
                <img
                    src="https://res.cloudinary.com/opnul5cj/image/upload/v1795973933/fsxzwz7x2iqxbminadc8.webp"
                    alt=""
                    aria-hidden="true"
                    fetchPriority="high"
                    className="absolute inset-0 -z-20 w-full h-full object-cover object-center"
                />

                {/* Dark Overlay */}
                {/* <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--bg-page)]/90 via-[var(--bg-page)]/65 to-[var(--bg-page)]/30" /> */}

                {/* Content */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] leading-tight">
                        {tr('Boat', 'ملف')}
                        <br />
                        {tr('Profile', 'المركب')}
                    </h1>

                    <p className="hidden md:block max-w-xl text-[#FFFFFF] text-base leading-relaxed border-s-2 border-[var(--border-default)] ps-6">
                        {tr(
                            "No Matter The Journey, We Have A Boat For Your Story. Explore Egypt's Stunning Waterways With A Curated Selection Of Vessels And Seasoned Captains.",
                            'مهما كانت رحلتك، عندنا المركب المناسب لقصتك. استكشف مجاري مصر المائية الساحرة مع مجموعة مختارة من المراكب وقباطنة ذوي خبرة.'
                        )}
                    </p>
                </div>
            </section>

            {/* ===================== Main content ===================== */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Owner + title */}
                <div className="flex items-center gap-3 mb-1">
                    {ownerAvatar ? (
                        <img src={ownerAvatar} alt={ownerName} className="w-11 h-11 rounded-full object-cover" />
                    ) : (
                        <div className="w-11 h-11 rounded-full bg-[var(--bg-section)] flex items-center justify-center">
                            <User className="w-5 h-5 text-[var(--text-muted)]" />
                        </div>
                    )}
                    <div className="leading-tight">
                        <div className="text-sm font-bold text-[var(--text-primary)]">{ownerName}</div>
                        <div className="text-xs text-[var(--text-secondary)]">{tr('Boat Owner', 'مالك المركب')}</div>
                    </div>
                </div>
                <h2 className="text-3xl font-black text-[var(--text-primary)] mb-5">{experience.title[lang]}</h2>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* ---------------- Left column ---------------- */}
                    <div className="lg:col-span-8 space-y-10 min-w-0">
                        {/* Gallery: 1 large + 4 small, last with +N */}
                        <div>
                            <div className="grid grid-cols-4 grid-rows-2 gap-2 h-64 sm:h-[360px]">
                                {gallery.map((img, idx) => {
                                    const isLast = idx === 4 && extraCount > 0;
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setLightboxIndex(idx)}
                                            className={`relative overflow-hidden rounded-lg cursor-pointer ${idx === 0 ? 'col-span-2 row-span-2' : ''}`}
                                        >
                                            <img
                                                src={img}
                                                alt={`${experience.title[lang]} ${idx + 1}`}
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                            />
                                            {isLast && (
                                                <span className="absolute inset-0 bg-black/55 text-white text-2xl font-black flex items-center justify-center">
                                                    +{extraCount}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex items-center gap-2 mt-3 text-sm">
                                <Stars value={rating} />
                                <span className="font-semibold text-[var(--text-primary)]">{Number(rating).toFixed(1)}</span>
                                <span className="text-[var(--text-secondary)]">({reviewCount})</span>
                                <span className="text-[var(--border-default)]">•</span>
                                <span className="text-[var(--text-secondary)] capitalize">
                                    {experience.categoryLabel?.[lang] || experience.category}
                                </span>
                            </div>
                        </div>

                        {/* Overview */}
                        <section>
                            <SectionTitle>{tr('Overview', 'نظرة عامة')}</SectionTitle>
                            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                                {experience.description[lang]}
                            </p>
                        </section>

                        {/* Specifications */}
                        <section>
                            <SectionTitle>{tr('Specifications', 'المواصفات')}</SectionTitle>
                            <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
                                {specs.map(([label, value]) => (
                                    <div key={label} className="flex items-center justify-between py-3.5 text-sm">
                                        <span className="font-semibold text-[var(--text-primary)]">{label}</span>
                                        <span className="text-[var(--text-secondary)] capitalize">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Available services */}
                        {services.length > 0 && (
                            <section>
                                <SectionTitle>{tr('Available Services', 'الخدمات المتاحة')}</SectionTitle>
                                <p className="text-xs text-[var(--text-secondary)] mb-3">
                                    {tr(
                                        'Tap a service to add it to your booking. Selected services appear in the sidebar.',
                                        'اضغط على الخدمة لإضافتها للحجز. الخدمات المختارة تظهر في الشريط الجانبي.'
                                    )}
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {services.map(s => {
                                        const checked = selectedServices.includes(s.id);
                                        return (
                                            <label
                                                key={s.id}
                                                className={`flex items-start gap-3 w-full sm:w-72 p-3 rounded-lg border cursor-pointer transition-colors ${checked ? 'border-[var(--color-primary)] bg-[var(--bg-section)]' : 'border-[var(--border-default)] bg-[var(--bg-surface)]'}`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() => toggleService(s.id)}
                                                    className="mt-1 accent-[var(--color-primary)]"
                                                />
                                                <div>
                                                    <div className="text-sm font-bold text-[var(--text-primary)]">
                                                        {s.title?.[lang] || s.name?.[lang] || s.title || s.name}
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-xs font-bold text-[var(--color-primary)]">
                                                            {s.price} {t('common.currency')}
                                                        </span>
                                                        <span className="text-[10px] px-1.5 py-0.5 bg-[var(--bg-section)] text-[var(--text-secondary)] rounded">
                                                            {getServiceUnitLabel(s, lang)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            </section>
                        )}

                        {/* Boat facilities */}
                        <section>
                            <SectionTitle>{tr('Boat Facilities', 'مرافق المركب')}</SectionTitle>
                            <div className="flex flex-wrap gap-3">
                                {(experience.amenities?.[lang] || []).map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-3 w-full sm:w-72 p-3 rounded-lg bg-[var(--bg-section)] border border-[var(--border-subtle)]"
                                    >
                                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                                        <span className="text-sm text-[var(--text-primary)]">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Meet your captain */}
                        <section>
                            <SectionTitle>{tr('Meet Your Captain', 'تعرّف على القبطان')}</SectionTitle>
                            <div className="p-5 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
                                <div className="flex items-center gap-4 mb-3">
                                    {ownerAvatar ? (
                                        <img src={ownerAvatar} alt={ownerName} className="w-20 h-20 rounded-full object-cover" />
                                    ) : (
                                        <div className="w-20 h-20 rounded-full bg-[var(--bg-surface)] flex items-center justify-center">
                                            <User className="w-8 h-8 text-[var(--text-muted)]" />
                                        </div>
                                    )}
                                    <div>
                                        <div className="text-lg font-bold text-[var(--text-primary)]">{ownerName}</div>
                                        {owner.since && (
                                            <div className="text-xs font-semibold text-brand-orange">
                                                {tr('Member since', 'عضو منذ')} {owner.since}
                                            </div>
                                        )}
                                        <Stars value={owner.rating || 0} size="w-3.5 h-3.5" />
                                    </div>
                                </div>
                                <p className="text-sm text-[var(--text-secondary)] mb-4 capitalize">
                                    {experience.categoryLabel?.[lang] || experience.category} {tr('owner', 'مالك')}
                                </p>
                                <Button to="/contact" variant="primary" size="md">
                                    {tr('Contact Owner', 'تواصل مع المالك')}
                                </Button>
                            </div>
                        </section>

                        {/* Pricing options */}
                        <section>
                            <SectionTitle>{tr('Pricing Options', 'خيارات التسعير')}</SectionTitle>
                            <div className="text-sm font-bold text-[var(--text-primary)]">{tr('Per Day Rental', 'إيجار يومي')}</div>
                            <div className="text-sm text-[var(--text-secondary)]">
                                {tr('From', 'يبدأ من')} {experience.price?.toLocaleString()} {t('common.currency')}
                            </div>
                        </section>

                        {/* Good to know */}
                        <section>
                            <SectionTitle>{tr('Good to Know', 'معلومات مهمة')}</SectionTitle>
                            <ul className="p-5 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)] space-y-3">
                                {goodToKnow.map((line, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                                        <span className="w-5 h-5 rounded-full bg-[#005A9C]/10 dark:bg-[#2E8BFF]/20 text-[#005A9C] dark:text-[#2E8BFF] flex items-center justify-center shrink-0 mt-0.5">
                                            <Check className="w-3 h-3" />
                                        </span>
                                        {line}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Cancellation policy */}
                        <section>
                            <SectionTitle>{tr('Withdrawal and Cancellation Policy', 'سياسة الانسحاب والإلغاء')}</SectionTitle>
                            <ul className="p-5 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)] space-y-4">
                                {cancellation.map((c, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <span className="w-5 h-5 rounded-full bg-orange-100 dark:bg-orange-950 text-brand-orange flex items-center justify-center shrink-0 mt-0.5">
                                            <Clock className="w-3 h-3" />
                                        </span>
                                        <div>
                                            <div className="text-sm font-bold text-[var(--text-primary)]">{c.title}</div>
                                            <div className="text-xs text-[var(--text-secondary)]">{c.note}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* From other operators */}
                        {relatedExperiences.length > 0 && (
                            <section>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                                        {tr('From other operators', 'من مشغّلين آخرين')}
                                    </h2>
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => document.getElementById('related-track')?.scrollBy({ left: dir === 'rtl' ? 300 : -300, behavior: 'smooth' })}
                                            className="w-7 h-7 rounded-full border border-[var(--border-default)] flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-section)] cursor-pointer"
                                            aria-label="Previous"
                                        >
                                            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => document.getElementById('related-track')?.scrollBy({ left: dir === 'rtl' ? -300 : 300, behavior: 'smooth' })}
                                            className="w-7 h-7 rounded-full border border-[var(--border-default)] flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-section)] cursor-pointer"
                                            aria-label="Next"
                                        >
                                            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                                        </button>
                                    </div>
                                </div>
                                <div id="related-track" className="flex gap-4 overflow-x-auto snap-x pb-2 [scrollbar-width:none]">
                                    {relatedExperiences.map(r => (
                                        <Link
                                            key={r.id}
                                            to={`/experiences/${r.id}`}
                                            className="snap-start shrink-0 w-56 sm:w-[calc((100%-2rem)/3)] rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:shadow-md transition-shadow"
                                        >
                                            <img src={r.images?.[0]} alt={r.title[lang]} className="w-full h-36 object-cover" />
                                            <div className="p-3">
                                                <div className="text-sm font-bold text-[var(--text-primary)] truncate">{r.title[lang]}</div>
                                                <div className="flex items-center justify-between mt-1">
                                                    <span className="text-xs font-bold text-[var(--color-primary)]">
                                                        {r.price?.toLocaleString()} {t('common.currency')}
                                                        {r.priceUnit ? ` / ${t(`common.${r.priceUnit}`)}` : ''}
                                                    </span>
                                                    <span className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                                                        <Stars value={r.rating || 0} size="w-2.5 h-2.5" />
                                                        ({r.reviewCount || 0})
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Customer reviews */}
                        <section>
                            <SectionTitle>{tr('Customer Reviews', 'آراء العملاء')}</SectionTitle>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-8">
                                <div className="text-center sm:text-start">
                                    <div className="text-5xl font-black text-[var(--text-primary)]">{Number(rating).toFixed(1)}</div>
                                    <div className="flex justify-center sm:justify-start my-1">
                                        <Stars value={rating} size="w-6 h-6" />
                                    </div>
                                    <div className="text-xs text-[var(--text-secondary)]">
                                        {tr(`Based on ${reviewCount} Reviews`, `بناءً على ${reviewCount} تقييم`)}
                                    </div>
                                </div>
                                <div className="flex-1 space-y-1.5">
                                    {breakdown.map(({ star, count }) => (
                                        <div key={star} className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                                            <span className="w-12 shrink-0">{star} {tr('Star', 'نجوم')}</span>
                                            <div className="flex-1 h-2 rounded-full bg-[var(--bg-section)] overflow-hidden">
    <div
        className="h-full bg-amber-400 rounded-full transition-all duration-500"
        style={{
            width: reviewCount > 0
                ? `${(count / reviewCount) * 100}%`
                : '0%'
        }}
    />
</div>
                                            <span className="w-4 text-end text-[var(--text-primary)]">{count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* <Button to={`/experiences/${experience.id}/review`} variant="primary" size="md" className="mt-6">
                                {tr('Write a Review', 'اكتب تقييمًا')}
                            </Button> */}
                            <Button
    onClick={handleWriteReview}
    variant="primary"
    size="md"
    className="mt-6"
>
    {tr('Write a Review', 'اكتب تقييمًا')}
</Button>

                            {reviews.length === 0 ? (
                                <p className="text-center text-sm text-[var(--text-secondary)] py-10">{tr('No reviews yet.', 'لا توجد تقييمات بعد.')}</p>
                            ) : (
                                <div className="mt-6 space-y-4">
                                    {reviews.map((r, idx) => (
                                        <div key={idx} className="p-4 rounded-lg border border-[var(--border-subtle)]">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-sm font-bold text-[var(--text-primary)]">{r.author}</span>
                                                <Stars value={r.rating} size="w-3.5 h-3.5" />
                                            </div>
                                            <p className="text-sm text-[var(--text-secondary)]">{r.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>

                    {/* ---------------- Right column: sticky booking card ---------------- */}
                    <aside className="lg:col-span-4 lg:relative">


                        <div className="lg:sticky lg:top-28">
                            <div
                                ref={bookingCardRef}
                                className={`bg-[var(--bg-surface)] rounded-xl border shadow-sm p-5 space-y-5 transition-colors duration-200 ${bookingError
                                    ? 'border-red-500 ring-2 ring-red-500/20'
                                    : 'border-[var(--border-default)]'
                                    }`}
                            >
                                {/* Mode tabs */}
                                <div className="flex gap-2">
                                    {[
                                        [
                                            'booking',
                                            isHourly
                                                ? tr('Per Hour', 'بالساعة')
                                                : isPerPerson
                                                  ? tr('Per Person', 'بالفرد')
                                                  : tr('Per Day', 'باليوم')
                                        ],
                                        ['custom', tr('Custom Request', 'طلب مخصص')]
                                    ].map(([key, label]) => (
                                        <button
                                            key={key}
                                            type="button"
                                            onClick={() => setMode(key)}
                                            className={`px-3 py-1.5 rounded-md text-xs font-semibold border cursor-pointer transition-colors ${mode === key ? 'bg-[var(--color-primary)] text-[var(--bg-page)] border-[var(--color-primary)]' : 'bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-default)] hover:border-[var(--border-default)]'}`}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>

                                {mode === 'custom' ? (
                                    <div className="text-sm text-[var(--text-secondary)] leading-relaxed space-y-4">
                                        <p>
                                            {tr(
                                                'Need a different duration or a special occasion? Send us the details and the host will reply with a tailored offer.',
                                                'محتاج مدة مختلفة أو مناسبة خاصة؟ ابعتلنا التفاصيل وصاحب المركب هيرد بعرض مناسب.'
                                            )}
                                        </p>
                                        <Button to="/contact" variant="blue" size="lg" className="w-full">
                                            {tr('Send Custom Request', 'أرسل طلبًا مخصصًا')}
                                        </Button>
                                    </div>
                                ) : (
                                    <>
                                        {/* Pricing */}
                                        <div className="flex items-baseline justify-between gap-2">
                                            <h3 className="text-lg font-extrabold text-[var(--text-primary)]">{tr('Pricing', 'السعر')}</h3>
                                            <div className="text-end">
                                                <span className="text-xl font-black text-[var(--color-primary)]">{experience.price?.toLocaleString()}</span>
                                                <span className="text-xs font-semibold text-[var(--text-secondary)] ms-1">
                                                    {getPriceUnitLabel(experience.priceUnit, lang)}
                                                </span>
                                            </div>
                                        </div>

                                        <div>
                                            <BookingCalendar
                                                lang={lang}
                                                range={range}
                                                onChange={setRange}
                                                multiDay={isMultiDay}
                                            />
                                        </div>

                                        {/* Time fields according to priceUnit */}
                                        {isHourly ? (
                                            <div className="space-y-2">
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div>
                                                        <label className="text-[11px] text-[var(--text-secondary)] block mb-1">
                                                            {tr('Start Time', 'وقت البداية')}
                                                        </label>
                                                        <div className="relative">
                                                            <select
                                                                value={startTime}
                                                                onChange={e => setStartTime(e.target.value)}
                                                                className="w-full appearance-none text-xs border border-[var(--border-default)] rounded-md px-3 py-2 pe-8 bg-[var(--bg-page)] text-[var(--text-primary)] cursor-pointer"
                                                            >
                                                                <option value="">{tr('Select', 'اختر')}</option>
                                                                {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].map(h => (
                                                                    <option key={h} value={h}>{h}</option>
                                                                ))}
                                                            </select>
                                                            <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 end-2.5 pointer-events-none" />
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <label className="text-[11px] text-[var(--text-secondary)] block mb-1">
                                                            {tr('End Time', 'وقت النهاية')}
                                                        </label>
                                                        <div className="relative">
                                                            <select
                                                                value={endTime}
                                                                onChange={e => setEndTime(e.target.value)}
                                                                className="w-full appearance-none text-xs border border-[var(--border-default)] rounded-md px-3 py-2 pe-8 bg-[var(--bg-page)] text-[var(--text-primary)] cursor-pointer"
                                                            >
                                                                <option value="">{tr('Select', 'اختر')}</option>
                                                                {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'].map(h => (
                                                                    <option key={h} value={h}>{h}</option>
                                                                ))}
                                                            </select>
                                                            <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 end-2.5 pointer-events-none" />
                                                        </div>
                                                    </div>
                                                </div>

                                                {hours > 0 ? (
                                                    <p className="text-[11px] font-semibold text-[#005A9C] dark:text-[#F1FF39]">
                                                        {tr(`Duration: ${hours} hour(s)`, `المدة المحسوبة: ${hours} ساعة`)}
                                                    </p>
                                                ) : (
                                                    <p className="text-[11px] font-semibold text-red-500">
                                                        {tr('End time must be after start time.', 'وقت النهاية يجب أن يكون بعد وقت البداية.')}
                                                    </p>
                                                )}
                                            </div>
                                        ) : (
                                            <div>
                                                <label className="text-[11px] text-[var(--text-secondary)] block mb-1">
                                                    {tr('Start Time / Trip Slot', 'وقت البدء / موعد الرحلة')}
                                                </label>
                                                <div className="relative w-40">
                                                    <select
                                                        value={startTime}
                                                        onChange={e => setStartTime(e.target.value)}
                                                        className="w-full appearance-none text-xs border border-[var(--border-default)] rounded-md px-3 py-2 pe-8 bg-[var(--bg-page)] text-[var(--text-primary)] cursor-pointer"
                                                    >
                                                        <option value="">{tr('Select', 'اختر')}</option>
                                                        {['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'].map(h => (
                                                            <option key={h} value={h}>{h}</option>
                                                        ))}
                                                    </select>
                                                    <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 end-2.5 pointer-events-none" />
                                                </div>
                                            </div>
                                        )}

                                        {/* Guests */}
                                        <div>
                                            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] mb-2">
                                                <User className="w-3.5 h-3.5" />
                                                {tr('Number of guests', 'عدد الضيوف')}
                                            </div>
                                            <div className="flex items-center justify-between border border-[var(--border-default)] rounded-md">
                                                <button
                                                    type="button"
                                                    onClick={() => setGuests(g => Math.max(1, g - 1))}
                                                    className="px-4 py-2 cursor-pointer text-[var(--text-secondary)] hover:bg-[var(--bg-section)]"
                                                    aria-label="Decrease guests"
                                                >
                                                    <Minus className="w-3.5 h-3.5" />
                                                </button>
                                                <span className="text-sm font-bold text-[var(--text-primary)]">{guests}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => setGuests(g => Math.min(experience.capacity || 99, g + 1))}
                                                    className="px-4 py-2 cursor-pointer text-[var(--text-secondary)] hover:bg-[var(--bg-section)]"
                                                    aria-label="Increase guests"
                                                >
                                                    <Plus className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>

                                        <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={hasChildren}
                                                onChange={e => setHasChildren(e.target.checked)}
                                                className="accent-[var(--color-primary)]"
                                            />
                                            {tr('Children (1–12 years)', 'أطفال (1–12 سنة)')}
                                        </label>

                                        {/* Add-on services */}
                                        <div>
                                            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] mb-2">
                                                <Check className="w-3.5 h-3.5" />
                                                {tr('Add-on Services', 'خدمات إضافية')}
                                            </div>
                                            <div className="border border-[var(--border-default)] rounded-md p-3 text-xs text-[var(--text-secondary)] text-center">
                                                {selectedServices.length === 0 ? (
                                                    tr('No services selected — pick from the Services section above', 'لم يتم اختيار خدمات — اختر من قسم الخدمات بالأعلى')
                                                ) : (
                                                    <ul className="space-y-1 text-start">
                                                        {services.filter(s => selectedServices.includes(s.id)).map(s => {
                                                            const computedServicePrice = calculateServicePrice(s, {
                                                                guests,
                                                                hours: isHourly ? Math.max(hours, 1) : 1,
                                                                days,
                                                            });
                                                            return (
                                                                <li key={s.id} className="flex items-center justify-between text-[var(--text-primary)]">
                                                                    <span>
                                                                        {s.title?.[lang] || s.name?.[lang] || s.title || s.name}{' '}
                                                                        <span className="text-[10px] text-[var(--text-muted)]">({getServiceUnitLabel(s, lang)})</span>
                                                                    </span>
                                                                    <span className="flex items-center gap-2">
                                                                        {computedServicePrice.toLocaleString()} {t('common.currency')}
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => toggleService(s.id)}
                                                                            className="text-[var(--text-muted)] hover:text-red-500 cursor-pointer"
                                                                            aria-label="Remove service"
                                                                        >
                                                                            <X className="w-3 h-3" />
                                                                        </button>
                                                                    </span>
                                                                </li>
                                                            );
                                                        })}
                                                    </ul>
                                                )}
                                            </div>
                                        </div>

                                        {/* Breakdown */}
                                        <div className="space-y-1.5 text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-4">
                                            <div className="flex justify-between">
                                                <span>
                                                    {isHourly
                                                        ? `${experience.price} × ${hours} ${tr('hrs', 'ساعة')} × ${guests} ${tr('guests', 'أفراد')}`
                                                        : isPerPerson
                                                          ? `${experience.price} × ${guests} ${tr('guests', 'أفراد')}`
                                                          : `${experience.price} × ${days} ${tr('days', 'أيام')}`}
                                                </span>
                                                <span className="font-semibold text-[var(--text-primary)]">{t('common.currency')} {baseTotal.toLocaleString()}</span>
                                            </div>
                                            {servicesTotal > 0 && (
                                                <div className="flex justify-between">
                                                    <span>{tr('Add-on services', 'الخدمات الإضافية')}</span>
                                                    <span className="font-semibold text-[var(--text-primary)]">{t('common.currency')} {servicesTotal.toLocaleString()}</span>
                                                </div>
                                            )}
                                            <div className="flex justify-between">
                                                <span>{tr('Service fee (3%)', 'رسوم الخدمة (3%)')}</span>
                                                <span className="font-semibold text-[var(--text-primary)]">{t('common.currency')} {serviceFee.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-sm font-black text-[var(--text-primary)] pt-3">
                                                <span>{tr('Total', 'الإجمالي')}</span>
                                                <span>{t('common.currency')} {total.toLocaleString()}</span>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleRequest}
                                            className="w-full py-3 rounded-md bg-[var(--color-primary)] text-[var(--bg-page)] text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer"
                                        >
                                            {tr('Request to Book', 'اطلب الحجز')}
                                        </button>

                                        <div className="flex items-start gap-2 text-[11px] text-[var(--text-muted)] leading-snug">
                                            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                            {tr(
                                                "You won't be charged yet. The host will review your request.",
                                                'لن يتم خصم أي مبلغ الآن. صاحب المركب سيراجع طلبك.'
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* ===================== Lightbox ===================== */}
            {lightboxIndex !== null && (
                <div
                    className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
                    onClick={() => setLightboxIndex(null)}
                >
                    <button
                        type="button"
                        className="absolute top-5 end-5 text-white cursor-pointer"
                        onClick={() => setLightboxIndex(null)}
                        aria-label="Close"
                    >
                        <X className="w-7 h-7" />
                    </button>
                    <button
                        type="button"
                        className="absolute start-4 text-white p-2 cursor-pointer rtl:rotate-180"
                        onClick={e => {
                            e.stopPropagation();
                            setLightboxIndex(i => (i - 1 + images.length) % images.length);
                        }}
                        aria-label="Previous image"
                    >
                        <ChevronLeft className="w-8 h-8" />
                    </button>
                    <img
                        src={images[lightboxIndex]}
                        alt=""
                        className="max-h-[85vh] max-w-full rounded-lg object-contain"
                        onClick={e => e.stopPropagation()}
                    />
                    <button
                        type="button"
                        className="absolute end-4 text-white p-2 cursor-pointer rtl:rotate-180"
                        onClick={e => {
                            e.stopPropagation();
                            setLightboxIndex(i => (i + 1) % images.length);
                        }}
                        aria-label="Next image"
                    >
                        <ChevronRight className="w-8 h-8" />
                    </button>
                </div>
            )}
        </div>
    );
};