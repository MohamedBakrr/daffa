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
    Anchor,
    ArrowUpRight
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
        <label htmlFor={`field-${id}`} className="block text-xs font-bold text-[var(--text-secondary)] mb-2">
            {label}
            {required && <span className="text-red-500"> *</span>}
        </label>
        {children}
        {error && (
            <p id={`error-${id}`} role="alert" className="text-xs text-red-500 font-medium mt-1.5">
                {error}
            </p>
        )}
    </div>
);

const EMPTY_FORM = { name: '', email: '', phone: '', subject: '', message: '' };

const inputBase =
    'w-full px-4 py-3.5 bg-[var(--bg-elevated)] dark:bg-[#07182A] border rounded-xl text-sm text-[var(--text-primary)] dark:text-[#EAF4FF] placeholder:text-[var(--text-muted)] dark:placeholder:text-[#7891A8] focus:outline-none transition-all duration-300';

const inputOk =
    'border-[var(--border-default)] dark:border-white/[0.10] focus:border-[#005A9C] dark:focus:border-[#2E8BFF] focus:ring-4 focus:ring-[#005A9C]/10 dark:focus:ring-[#2E8BFF]/15';

const inputBad =
    'border-red-400 dark:border-red-400/70 bg-red-500/5 dark:bg-red-500/[0.07] focus:border-red-500 focus:ring-4 focus:ring-red-500/10';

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
            href: 'mailto:support@daffa.pro',
            ltr: true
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

    const cities = [
        tr('Aswan', 'أسوان'),
        tr('Luxor', 'الأقصر'),
        tr('Philae Temple', 'معبد فيلة'),
        tr('Nubian Village', 'القرية النوبية'),
        tr('Abu Simbel', 'أبو سمبل')
    ];

    return (
        <div className="pt-0 pb-24 min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-500 dark:bg-[#071525]">

            {/* ======================== Header Banner ======================== */}
            <section className="relative isolate min-h-[380px] sm:min-h-[420px] flex items-center text-white mb-12 overflow-hidden">
                <img
                    src={COVER_IMAGE}
                    alt=""
                    aria-hidden="true"
                    fetchPriority="high"
                    className="absolute inset-0 -z-20 w-full h-full object-cover object-center"
                />
                {/* <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061426]/95 via-[#07182c]/75 to-[#07182c]/30 dark:from-[#020B16]/95 dark:via-[#06182C]/80 dark:to-[#005A9C]/35" /> */}

                <div className="pt-12 relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                    <div className="max-w-3xl">
                        <span className={`text-xs font-extrabold text-[#F1FF39] block mb-4 ${eyebrow}`}>
                            {t('contact.eyebrow')}
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-5 leading-tight text-white">
                            {t('contact.title')}
                        </h1>
                        <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-2xl font-medium">
                            {t('contact.description')}
                        </p>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

                    {/* ===================== Left: Direct Channels & Support ===================== */}
                    <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
                        <Reveal>
                            <div className="bg-[var(--bg-surface)] dark:bg-[#0B2035] rounded-3xl p-5 sm:p-6 border border-[var(--border-default)] dark:border-white/[0.08] shadow-[var(--shadow-card)] dark:shadow-[0_16px_45px_rgba(0,0,0,0.22)] transition-colors duration-300">
                                <div className="flex items-center justify-between px-2 pb-4 mb-2 border-b border-[var(--border-subtle)] dark:border-white/[0.08]">
                                    <h2 className="text-lg font-black text-[var(--text-primary)] dark:text-[#EAF4FF]">
                                        {tr('Direct Channels', 'قنوات الاتصال المباشرة')}
                                    </h2>
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#005A9C] dark:text-[#F1FF39]">
                                        24/7
                                    </span>
                                </div>

                                <ul className="divide-y divide-[var(--border-subtle)]">
                                    {channels.map(({ icon: Icon, label, value, href, ltr, external, accent }) => {
                                        const row = (
                                            <>
                                                <span
                                                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
    accent === 'whatsapp'
        ? 'bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white'
        : 'bg-[#005A9C]/10 dark:bg-[#2E8BFF]/10 text-[#005A9C] dark:text-[#65B7FF] group-hover:bg-[#005A9C] dark:group-hover:bg-[#2E8BFF] group-hover:text-white'
}`}
                                                >
                                                    <Icon className="w-5 h-5" />
                                                </span>
                                                <span className="flex-1 min-w-0">
                                                    <span className="text-xs font-semibold text-[var(--text-secondary)] block mb-0.5">
                                                        {label}
                                                    </span>
                                                    <span
                                                        dir={ltr ? 'ltr' : undefined}
                                                        className={`text-sm font-bold block break-words ${
                                                            accent === 'whatsapp'
                                                                ? 'text-emerald-600 dark:text-emerald-400'
                                                                : 'text-[var(--text-primary)]'
                                                        } ${ltr ? 'text-start' : ''}`}
                                                    >
                                                        {value}
                                                    </span>
                                                </span>
                                                {href && (
                                                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#005A9C] dark:group-hover:text-[#F1FF39] transition-colors shrink-0" />
                                                )}
                                            </>
                                        );

                                        return (
                                            <li key={label}>
                                                {href ? (
                                                    <a
                                                        href={href}
                                                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                                        className="group flex items-center gap-4 px-2 sm:px-3 py-3.5 rounded-2xl hover:bg-[var(--bg-elevated)] dark:hover:bg-[#132D46] transition-all duration-300"
                                                    >
                                                        {row}
                                                    </a>
                                                ) : (
                                                    <div className="group flex items-center gap-4 px-2 sm:px-3 py-3.5">{row}</div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </Reveal>

                        {/* Support callout — Deep Ocean card */}
                        <Reveal delay={120}>
                            <div
                                className="relative overflow-hidden rounded-3xl p-7 text-white shadow-[0_20px_50px_rgba(7,24,44,0.22)] dark:shadow-[0_20px_55px_rgba(0,0,0,0.35)] border border-white/10"
                                style={{
    background: 'linear-gradient(145deg, #075B91 0%, #0B3155 48%, #061426 100%)'
}}
                            >
                                <Anchor
                                    className="absolute -bottom-8 -end-6 w-44 h-44 text-white/[0.06] pointer-events-none"
                                    strokeWidth={1.2}
                                    aria-hidden="true"
                                />
                                <h3 className="relative text-lg font-black mb-2" style={{ color: LIME }}>
                                    {tr('Continuous Traveler Support', 'دعم مستمر للمسافرين')}
                                </h3>
                                <p className="relative text-sm text-slate-100/90 leading-7 mb-5 font-medium">
                                    {tr(
                                        'DAFFA coordinators are stationed on the ground for real-time trip coordination across Egypt’s waters.',
                                        'فريق منسقي دَفّة متواجد على الأرض لتقديم الدعم الميداني وضمان سير رحلتك على أكمل وجه.'
                                    )}
                                </p>
                                <div className="relative flex flex-wrap gap-2">
                                    {cities.map(c => (
                                        <span
                                            key={c}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs font-bold text-white"
                                        >
                                            <MapPin className="w-3 h-3" style={{ color: LIME }} />
                                            {c}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* ===================== Right: Contact Form ===================== */}
                    <Reveal delay={80} className="lg:col-span-7">
                        <div className="bg-[var(--bg-surface)] dark:bg-[#0B2035] rounded-3xl p-6 sm:p-10 border border-[var(--border-default)] dark:border-white/[0.08] shadow-[var(--shadow-card)] dark:shadow-[0_16px_45px_rgba(0,0,0,0.22)] transition-colors duration-300">
                            <div className="mb-8 pb-5 border-b border-[var(--border-subtle)] dark:border-white/[0.08]">
                                <span className={`text-[11px] font-extrabold text-[#005A9C] dark:text-[#F1FF39] block mb-1.5 ${eyebrow}`}>
                                    {tr('Send a Message', 'أرسل استفسارك')}
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] mb-1.5">
                                    {t('contact.formTitle')}
                                </h2>
                                <p className="text-xs text-[var(--text-secondary)]">
                                    {tr('Fields marked with * are required.', 'الحقول المميزة بعلامة * مطلوبة.')}
                                </p>
                            </div>

                            {submitted ? (
                                <div className="text-center py-14 space-y-5" role="status">
                                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                                        <CheckCircle2 className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-black text-[var(--text-primary)]">{t('contact.successMsg')}</h3>
                                    <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                                        {tr(
                                            'We have received your message. Our concierge team will review your inquiry and get back to you shortly.',
                                            'لقد استلمنا رسالتك بنجاح. سيقوم فريقنا بمراجعة استفسارك والرد عليك في أقرب وقت.'
                                        )}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubmitted(false);
                                            setFormData(EMPTY_FORM);
                                        }}
                                        className="px-6 py-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] text-[var(--text-primary)] font-bold text-xs hover:border-[#005A9C] dark:hover:border-[#F1FF39] transition-colors cursor-pointer"
                                    >
                                        {tr('Send Another Message', 'إرسال رسالة أخرى')}
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <Field id="name" label={t('contact.name')} required error={errors.name}>
                                            <input
                                                id="field-name"
                                                type="text"
                                                autoComplete="name"
                                                placeholder={tr('e.g. Mohamed Ahmed', 'مثال: محمد أحمد')}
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
                                                placeholder="name@example.com"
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
                                                placeholder="+20 100 000 0000"
                                                value={formData.phone}
                                                onChange={setField('phone')}
                                                className={`${inputBase} text-start ${inputOk}`}
                                            />
                                        </Field>

                                        <Field id="subject" label={t('contact.subject')}>
                                            <input
                                                id="field-subject"
                                                type="text"
                                                placeholder={tr('Private charter inquiry...', 'استفسار عن حجز مركب خاص...')}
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
                                            placeholder={tr('Tell us about your preferred date, destination, and number of guests...', 'أخبرنا عن التاريخ المفضل، الوجهة، وعدد الضيوف...')}
                                            value={formData.message}
                                            onChange={setField('message')}
                                            aria-invalid={!!errors.message}
                                            aria-describedby={errors.message ? 'error-message' : undefined}
                                            className={`${inputBase} resize-y min-h-[140px] ${errors.message ? inputBad : inputOk}`}
                                        />
                                    </Field>

                                    <div className="pt-2">
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            size="lg"
                                            icon={Send}
                                            className="w-full sm:w-auto px-10 shadow-lg shadow-[#005A9C]/15 dark:shadow-[#2E8BFF]/10 dark:ring-1 dark:ring-white/10 transition-all duration-300"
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
