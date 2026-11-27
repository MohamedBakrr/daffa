import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export const LuxuryButton = ({
    children,
    to,
    href,
    onClick,
    type = 'button',
    variant = 'volt', // 'volt' | 'navy' | 'glass' | 'white' | 'outlineVolt'
    size = 'md',      // 'sm' | 'md' | 'lg'
    className = '',
    disabled = false,
    fullWidth = false,
    ...props
}) => {
    const { dir } = useLanguage();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    const baseStyles =
        'group relative inline-flex items-center justify-between rounded-full font-black tracking-wide transition-all duration-300 ease-out select-none cursor-pointer overflow-hidden border active:scale-[0.98]';

    const variantStyles = {
        volt: 'bg-[#F1FF39] text-[#0B192C] hover:bg-white border-[#F1FF39]/80 shadow-md hover:shadow-xl',
        navy: 'bg-[#102D55] text-white hover:bg-[#005a9c] border-[#102D55]/40 shadow-md hover:shadow-xl',
        glass: 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[#F1FF39] hover:text-[#0B192C] border-[var(--border-default)] hover:border-[#F1FF39] backdrop-blur-md shadow-sm hover:shadow-lg',
        white: 'bg-white text-[#0B192C] hover:bg-[#F1FF39] border-white shadow-md hover:shadow-xl',
        outlineVolt: 'border-2 border-[#F1FF39] text-[#F1FF39] hover:bg-[#F1FF39] hover:text-[#0B192C]',
    };

    const sizeStyles = {
        sm: 'px-4 py-2 text-xs',
        md: 'px-6 py-2.5 sm:py-3 text-xs sm:text-sm',
        lg: 'px-8 py-3.5 sm:py-4 text-sm sm:text-base',
    };

    const slotSize = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-5.5 h-5.5',
    };

    const iconSize = {
        sm: 'w-3.5 h-3.5',
        md: 'w-4 h-4',
        lg: 'w-4.5 h-4.5',
    };

    const widthClass = fullWidth ? 'w-full' : '';

    const content = (
        <>
            {/* 1. Leading Invisible Spacer: Matches arrow slot width to keep text mathematically 100% centered */}
            <span
                aria-hidden="true"
                className={`${slotSize[size] || slotSize.md} shrink-0 opacity-0 pointer-events-none select-none`}
            />

            {/* 2. Optical Center Text Label: Always strictly centered without shifting */}
            <span className="flex-1 text-center px-1 whitespace-nowrap z-10 transition-colors">
                {children}
            </span>

            {/* 3. Trailing Reserved Arrow Slot: Reserved width, arrow reveals on hover without resizing button */}
            <span
                aria-hidden="true"
                className={`${slotSize[size] || slotSize.md} shrink-0 inline-flex items-center justify-center overflow-hidden z-10`}
            >
                <span className="inline-flex items-center justify-center transition-all duration-300 ease-out opacity-0 -translate-x-2.5 rtl:translate-x-2.5 group-hover:opacity-100 group-hover:translate-x-0 rtl:group-hover:translate-x-0">
                    <ArrowIcon className={`${iconSize[size] || iconSize.md} stroke-[2.5]`} />
                </span>
            </span>
        </>
    );

    const finalClass = `${baseStyles} ${variantStyles[variant] || variantStyles.volt} ${sizeStyles[size] || sizeStyles.md} ${widthClass} ${className}`;

    if (to) {
        return (
            <Link to={to} className={finalClass} {...props}>
                {content}
            </Link>
        );
    }

    if (href) {
        return (
            <a href={href} className={finalClass} {...props}>
                {content}
            </a>
        );
    }

    return (
        <button type={type} onClick={onClick} disabled={disabled} className={finalClass} {...props}>
            {content}
        </button>
    );
};
