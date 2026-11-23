import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    MessageCircle,
    Send,
    CheckCircle2
} from 'lucide-react';

export const ContactPage = () => {
    const { t, lang } = useLanguage();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = lang === 'ar' ? 'الاسم مطلوب' : 'Name is required';
        if (!formData.email.trim()) newErrors.email = lang === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required';
        if (!formData.message.trim()) newErrors.message = lang === 'ar' ? 'نص الرسالة مطلوب' : 'Message is required';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setSubmitted(true);
    };

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-on-dark)]">

            {/* Banner */}
            <div className="bg-[#07182c] text-white py-14 mb-12 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <span className="text-xs uppercase font-bold text-brand-orange tracking-widest block mb-2">
                            {t('contact.eyebrow')}
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
                            {t('contact.title')}
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                            {t('contact.description')}
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                    {/* Left Column: Contact Cards */}
                    <div className="lg:col-span-5 space-y-4">

                        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
                            <h3 className="font-extrabold text-slate-900 text-lg border-b border-slate-100 pb-3">
                                {lang === 'ar' ? 'قنوات الاتصال المباشرة' : 'Direct Channels'}
                            </h3>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#093b77] flex items-center justify-center shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-xs text-slate-400 block">{t('contact.phoneLabel')}</span>
                                        <a href="tel:+201023456789" className="text-sm font-bold text-slate-800 hover:text-[#093b77] dir-ltr text-start block">
                                            {t('contact.phoneValue')}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                        <MessageCircle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-xs text-slate-400 block">WhatsApp</span>
                                        <a href="https://wa.me/201023456789" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-emerald-700 hover:underline">
                                            {lang === 'ar' ? 'محادثة فورية عبر واتساب' : 'Chat directly via WhatsApp'}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-xs text-slate-400 block">{t('contact.emailLabel')}</span>
                                        <a href="mailto:support@daffa.pro" className="text-sm font-bold text-slate-800 hover:text-[#093b77]">
                                            {t('contact.emailValue')}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-xs text-slate-400 block">{t('contact.locationLabel')}</span>
                                        <span className="text-sm font-bold text-slate-800">
                                            {t('contact.locationValue')}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-xs text-slate-400 block">{t('contact.workingHoursLabel')}</span>
                                        <span className="text-sm font-bold text-slate-800">
                                            {t('contact.workingHoursValue')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Reassurance Callout */}
                        <div className="p-5 rounded-2xl bg-[#093b77]/5 border border-[#093b77]/15 text-xs text-slate-600 leading-relaxed">
                            <span className="font-bold text-[#093b77] block mb-1">
                                {lang === 'ar' ? 'دعم مستمر للمسافرين' : 'Continuous Traveler Support'}
                            </span>
                            {lang === 'ar'
                                ? 'فريق منسقي دَفّة متواجد في أسوان، الأقصر، وشرم الشيخ لتقديم الدعم الميداني وضمان سير رحلتك على أكمل وجه.'
                                : 'DAFFA coordinators are stationed on the ground in Aswan, Luxor, and Sharm El Sheikh for real-time trip coordination.'}
                        </div>

                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md">
                        <h3 className="text-2xl font-black text-slate-900 mb-6">
                            {t('contact.formTitle')}
                        </h3>

                        {submitted ? (
                            <div className="text-center py-12 space-y-4">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                    <CheckCircle2 className="w-10 h-10" />
                                </div>
                                <h4 className="text-xl font-bold text-slate-900">{t('contact.successMsg')}</h4>
                                <p className="text-sm text-slate-500">
                                    {lang === 'ar' ? 'سنقوم بمراجعة استفسارك والرد عليك في أقرب وقت.' : 'We will review your inquiry and get back to you shortly.'}
                                </p>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSubmitted(false);
                                        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                                    }}
                                    className="px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                                >
                                    {lang === 'ar' ? 'إرسال رسالة أخرى' : 'Send Another Message'}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 mb-1.5">{t('contact.name')} *</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#093b77]"
                                        />
                                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 mb-1.5">{t('booking.email')} *</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#093b77]"
                                        />
                                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 mb-1.5">{t('booking.phone')}</label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#093b77]"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 mb-1.5">{t('contact.subject')}</label>
                                        <input
                                            type="text"
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#093b77]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">{t('contact.message')} *</label>
                                    <textarea
                                        rows="4"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#093b77]"
                                    />
                                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                                </div>

                                <div className="pt-2">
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

                </div>
            </div>
        </div>
    );
};
