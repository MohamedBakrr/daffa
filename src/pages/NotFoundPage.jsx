import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Button } from '../components/ui/Button';
import { Compass, Anchor } from 'lucide-react';

export const NotFoundPage = () => {
    const { lang, t } = useLanguage();

    return (
        <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-[var(--bg-page)] text-[var(--text-on-dark)] px-4 text-center">
            <div className="max-w-md mx-auto space-y-6">
                <div className="w-20 h-20 rounded-3xl bg-[var(--surface-offwhite)] text-[var(--text-on-dark)] flex items-center justify-center mx-auto shadow-xs">
                    <Compass className="w-10 h-10 animate-spin-slow" />
                </div>

                <h1 className="text-4xl sm:text-5xl font-black text-[var(--text-on-dark)] tracking-tight">404</h1>

                <div className="space-y-2">
                    <h2 className="text-xl font-bold text-[var(--text-on-dark)]">
                        {lang === 'ar' ? 'الصفحة التي تبحث عنها غير موجودة' : 'Page Not Found'}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        {lang === 'ar'
                            ? 'يبدو أنك أبحرت بعيداً عن المسار! يمكنك العودة إلى بر الأمان واستكشاف رحلات دَفّة.'
                            : 'It seems you sailed off course! Return to safe harbor and explore DAFFA voyages.'}
                    </p>
                </div>

                <div>
                    <Button to="/" variant="primary" size="md" icon={Anchor}>
                        {t('common.backToHome')}
                    </Button>
                </div>
            </div>
        </div>
    );
};
