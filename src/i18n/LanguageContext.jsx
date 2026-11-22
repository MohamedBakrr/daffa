import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => {
        return localStorage.getItem('daffa_lang') || 'ar';
    });

    const dir = lang === 'ar' ? 'rtl' : 'ltr';

    useEffect(() => {
        localStorage.setItem('daffa_lang', lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = dir;
    }, [lang, dir]);

    const toggleLanguage = () => {
        setLang(prev => (prev === 'ar' ? 'en' : 'ar'));
    };

    const t = (path) => {
        const keys = path.split('.');
        let current = translations[lang];
        for (const key of keys) {
            if (current && current[key] !== undefined) {
                current = current[key];
            } else {
                // Fallback to arabic or key itself
                let fallback = translations.ar;
                for (const fbKey of keys) {
                    if (fallback && fallback[fbKey] !== undefined) {
                        fallback = fallback[fbKey];
                    } else {
                        return path;
                    }
                }
                return fallback;
            }
        }
        return current;
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang, dir, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
