import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const themeOptions = {
    light: { icon: Sun, next: 'dark', label: 'Light mode' },
    dark: { icon: Moon, next: 'system', label: 'Dark mode' },
    system: { icon: Monitor, next: 'light', label: 'System mode' },
};

export const ThemeSelector = ({ isScrolled = false, className = '' }) => {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const isDark = resolvedTheme === 'dark';

    const current = themeOptions[theme] || themeOptions.system;
    const Icon = current.icon;

    return (
        <button
            type="button"
            onClick={() => setTheme(current.next)}
            title={`${current.label} — Switch to ${current.next}`}
            aria-label={`${current.label}. Switch to ${current.next}`}
            className={`w-8.5 h-8.5 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center shrink-0
                transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer
                ${
                    isDark
                        ? 'bg-white/10 text-white hover:bg-[#F1FF39] hover:text-[#0B192C] border border-white/20'
                        : 'bg-[#005a9c]/10 text-[#005a9c] hover:bg-[#005a9c] hover:text-white border border-[#005a9c]/20'
                } ${className}`}
        >
            <Icon size={18} strokeWidth={2} />
        </button>
    );
};