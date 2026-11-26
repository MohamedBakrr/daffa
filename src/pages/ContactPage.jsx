import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Button } from '../components/ui/Button';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    MessageCircle,
    Send,
    CheckCircle2,
    Anchor
} from 'lucide-react';

const COVER_IMAGE = 'https://res.cloudinary.com/opnul5cj/image/upload/v1795733407/zethqdly3g6eiwuxzikr.webp';
const LIME = '#F1FF39';

/* Fade-up on scroll, no extra dependency. Respects reduced motion. */
const Reveal = ({ children, delay = 0, className = '' }) => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === 'undefined') {
            el.dataset.visible = 'true';
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.dataset.visible = 'true';
                    io.disconnect();
                }
            },
            { threshold: 0.12 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`opacity-0 translate-y-8 data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0 transition-all duration-700 ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none ${className}`}
        >
            {children}
        </div>
    );
};

/* Defined outside the page so inputs keep focus while typing */
const Field = ({ id, label, required, error, children }) => (
    <div>
        <label htmlFor={`field-${id}`} className="block text-xs font-bold text-slate-700 mb-1.5">
            {label}
            {required && <span className="text-red-500"> *</span>}
        </label>
        {children}
        {error && (
            <p id={`error-${id}`} role="alert" className="text-xs text-red-500 mt-1.5">
                {error}
            </p>
        )}
    </div>
);

const EMPTY_FORM = { name: '', email: '', phone: '', subject: '', message: '' };

const inputBase =
    'w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-all';
const inputOk =
    'border-slate-200/80 focus:border-[#093b77]/50 focus:ring-4 focus:ring-[#093b77]/[0.06]';
const inputBad =
    'border-red-300 bg-red-50/40 focus:border-red-400 focus:ring-4 focus:ring-red-500/10';

export const ContactPage = () => {
    const { t, lang } = useLanguage();
    const isArabic = lang === 'ar';
    const tr = (en, ar) => (isArabic ? ar : en);
    const eyebrow = isArabic ? '' : 'uppercase tracking-widest';

    const [formData, setFormData] = useState(EMPTY_FORM);
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const setField = key => e => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
    };

    const handleSubmit = e => {
        e.preventDefault();
        const next = {};
        if (!formData.name.trim()) next.name = tr('Name is required', 'الاسم مطلوب');
        if (!formData.email.trim()) next.email = tr('Email is required', 'البريد الإلكتروني مطلوب');
        else if (!/^\S+@\S+\.\S+$/.test(formData.email.trim()))
            next.email = tr('Please enter a valid email', 'من فضلك أدخل بريدًا إلكترونيًا صحيحًا');
        if (!formData.message.trim()) next.message = tr('Message is required', 'نص الرسالة مطلوب');

        if (Object.keys(next).length > 0) {
            setErrors(next);
            document.getElementById(`field-${Object.keys(next)[0]}`)?.focus();
            return;
        }

        setErrors({});
        setSubmitted(true);
    };

    const channels = [
        {
            icon: Phone,
            label: t('contact.phoneLabel'),
            value: t('contact.phoneValue'),
            href: 'tel:+201023456789',
            ltr: true
        },
        {
            icon: MessageCircle,
            label: 'WhatsApp',
            value: tr('Chat directly via WhatsApp', 'محادثة فورية عبر واتساب'),
            href: 'https://wa.me/201023456789',
            external: true,
            accent: 'whatsapp'
        },
        {
            icon: Mail,
            label: t('contact.emailLabel'),
            value: t('contact.emailValue'),
            href: 'mailto:support@daffa.pro'
        },
        {
            icon: MapPin,
            label: t('contact.locationLabel'),
            value: t('contact.locationValue')
        },
        {
            icon: Clock,
            label: t('contact.workingHoursLabel'),
            value: t('contact.workingHoursValue')
        }
    ];

    const cities = [tr('Aswan', 'أسوان'), tr('Luxor', 'الأقصر'), tr('Sharm El Sheikh', 'شرم الشيخ')];

    return (
        <div className="pt-0 pb-20 min-h-screen bg-[#F5F7FA] text-slate-800">

            {/* ======================== Header (same as About / Experiences) ======================== */}
            <section className="relative isolate min-h-[400px] sm:min-h-[420px] flex items-center text-white mb-10 overflow-hidden">
                <img
                    src={COVER_IMAGE}
                    alt=""
                    aria-hidden="true"
                    fetchPriority="high"
                    className="absolute inset-0 -z-20 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07182c]/95 via-[#07182c]/70 to-[#07182c]/30" />

                <div className="pt-5 relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                    <div className="max-w-3xl">
                        <span className={`text-xs font-bold text-[#F1FF39] block mb-4 ${eyebrow}`}>
                            {t('contact.eyebrow')}
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5 leading-tight">
                            {t('contact.title')}
                        </h1>
                        <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-2xl">
                            {t('contact.description')}
                        </p>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

                    {/* ===================== Left: channels ===================== */}
                    <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
                        <Reveal>
                            <div className="bg-white rounded-3xl p-3 sm:p-4 border border-slate-200/80 shadow-sm">
                                <h2 className="px-3 sm:px-4 pt-3 pb-2 text-lg font-black text-[#07182c]">
                                    {tr('Direct Channels', 'قنوات الاتصال المباشرة')}
                                </h2>

                                <ul className="divide-y divide-slate-100">
                                    {channels.map(({ icon: Icon, label, value, href, ltr, external, accent }) => {
                                        const row = (
                                            <>
                                                <span
                                                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                                                        accent === 'whatsapp'
                                                            ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white'
                                                            : 'bg-[#093b77]/[0.07] text-[#093b77] group-hover:bg-[#093b77] group-hover:text-white'
                                                    }`}
                                                >
                                                    <Icon className="w-5 h-5" />
                                                </span>
                                                <span className="min-w-0">
                                                    <span className="text-xs text-slate-400 block">{label}</span>
                                                    <span
                                                        dir={ltr ? 'ltr' : undefined}
                                                        className={`text-sm font-bold block break-words ${
                                                            accent === 'whatsapp' ? 'text-emerald-700' : 'text-slate-800'
                                                        } ${ltr ? 'text-start' : ''}`}
                                                    >
                                                        {value}
                                                    </span>
                                                </span>
                                            </>
                                        );

                                        return (
                                            <li key={label}>
                                                {href ? (
                                                    <a
                                                        href={href}
                                                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                                        className="group flex items-center gap-4 px-3 sm:px-4 py-3.5 rounded-2xl hover:bg-slate-50 transition-colors"
                                                    >
                                                        {row}
                                                    </a>
                                                ) : (
                                                    <div className="group flex items-center gap-4 px-3 sm:px-4 py-3.5">{row}</div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </Reveal>

                        {/* Support callout — navy card, same family as the FAQ card */}
                        <Reveal delay={120}>
                            <div
                                className="relative overflow-hidden rounded-3xl p-7 text-white shadow-[0_20px_50px_rgba(7,24,44,0.22)]"
                                style={{ background: 'linear-gradient(170deg, #12407f 0%, #0b2b57 50%, #06162a 100%)' }}
                            >
                                <Anchor
                                    className="absolute -bottom-8 -end-6 w-44 h-44 text-white/[0.06] pointer-events-none"
                                    strokeWidth={1.2}
                                    aria-hidden="true"
                                />
                                <h3 className="relative text-lg font-semibold mb-2" style={{ color: LIME }}>
                                    {tr('Continuous Traveler Support', 'دعم مستمر للمسافرين')}
                                </h3>
                                <p className="relative text-sm text-slate-200/90 leading-7 mb-4">
                                    {tr(
                                        'DAFFA coordinators are stationed on the ground for real-time trip coordination.',
                                        'فريق منسقي دَفّة متواجد على الأرض لتقديم الدعم الميداني وضمان سير رحلتك على أكمل وجه.'
                                    )}
                                </p>
                                <div className="relative flex flex-wrap gap-2">
                                    {cities.map(c => (
                                        <span
                                            key={c}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs font-semibold"
                                        >
                                            <MapPin className="w-3 h-3" style={{ color: LIME }} />
                                            {c}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* ===================== Right: form ===================== */}
                    <Reveal delay={80} className="lg:col-span-7">
                        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
                            <h2 className="text-2xl font-black text-[#07182c] mb-1">{t('contact.formTitle')}</h2>
                            <p className="text-xs text-slate-400 mb-7">
                                {tr('Fields marked with * are required.', 'الحقول المميزة بعلامة * مطلوبة.')}
                            </p>

                            {submitted ? (
                                <div className="text-center py-12 space-y-4" role="status">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#07182c]">{t('contact.successMsg')}</h3>
                                    <p className="text-sm text-slate-500">
                                        {tr(
                                            'We will review your inquiry and get back to you shortly.',
                                            'سنقوم بمراجعة استفسارك والرد عليك في أقرب وقت.'
                                        )}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubmitted(false);
                                            setFormData(EMPTY_FORM);
                                        }}
                                        className="px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                                    >
                                        {tr('Send Another Message', 'إرسال رسالة أخرى')}
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <Field id="name" label={t('contact.name')} required error={errors.name}>
                                            <input
                                                id="field-name"
                                                type="text"
                                                autoComplete="name"
                                                value={formData.name}
                                                onChange={setField('name')}
                                                aria-invalid={!!errors.name}
                                                aria-describedby={errors.name ? 'error-name' : undefined}
                                                className={`${inputBase} ${errors.name ? inputBad : inputOk}`}
                                            />
                                        </Field>

                                        <Field id="email" label={t('booking.email')} required error={errors.email}>
                                            <input
                                                id="field-email"
                                                type="email"
                                                autoComplete="email"
                                                dir="ltr"
                                                value={formData.email}
                                                onChange={setField('email')}
                                                aria-invalid={!!errors.email}
                                                aria-describedby={errors.email ? 'error-email' : undefined}
                                                className={`${inputBase} text-start ${errors.email ? inputBad : inputOk}`}
                                            />
                                        </Field>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <Field id="phone" label={t('booking.phone')}>
                                            <input
                                                id="field-phone"
                                                type="tel"
                                                autoComplete="tel"
                                                dir="ltr"
                                                value={formData.phone}
                                                onChange={setField('phone')}
                                                className={`${inputBase} text-start ${inputOk}`}
                                            />
                                        </Field>

                                        <Field id="subject" label={t('contact.subject')}>
                                            <input
                                                id="field-subject"
                                                type="text"
                                                value={formData.subject}
                                                onChange={setField('subject')}
                                                className={`${inputBase} ${inputOk}`}
                                            />
                                        </Field>
                                    </div>

                                    <Field id="message" label={t('contact.message')} required error={errors.message}>
                                        <textarea
                                            id="field-message"
                                            rows={5}
                                            value={formData.message}
                                            onChange={setField('message')}
                                            aria-invalid={!!errors.message}
                                            aria-describedby={errors.message ? 'error-message' : undefined}
                                            className={`${inputBase} resize-y min-h-[130px] ${errors.message ? inputBad : inputOk}`}
                                        />
                                    </Field>

                                    <div className="pt-1">
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            size="md"
                                            icon={Send}
                                            className="w-full sm:w-auto px-8"
                                        >
                                            {t('contact.sendBtn')}
                                        </Button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </Reveal>
                </div>
            </div>
        </div>
    );
};