import React from 'react';
import { Link } from 'react-router-dom';

export const Button = ({
    children,
    to,
    href,
    onClick,
    type = 'button',
    variant = 'primary',
    size = 'md',
    disabled = false,
    className = '',
    icon: Icon,
    iconPosition = 'start'
}) => {
    const baseClasses = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none";

    const variants = {
        primary: "bg-[#093b77] hover:bg-[#072d5b] text-white shadow-md hover:shadow-lg focus:ring-[#093b77]",
        secondary: "bg-[#0c4a8c] hover:bg-[#093b77] text-white shadow-sm focus:ring-[#0c4a8c]",
        gold: "bg-[#c5a44e] hover:bg-[#b0903c] text-white shadow-md hover:shadow-lg focus:ring-[#c5a44e]",
        orange: "bg-[#e07a2c] hover:bg-[#c9651a] text-white shadow-md hover:shadow-lg focus:ring-[#e07a2c]",
        outline: "border-2 border-[#093b77] text-[#093b77] hover:bg-[#093b77] hover:text-white focus:ring-[#093b77]",
        outlineWhite: "border-2 border-white/80 text-white hover:bg-white hover:text-[#07182c] focus:ring-white",
        ghost: "text-slate-700 hover:bg-slate-100 focus:ring-slate-300",
        ghostWhite: "text-white/90 hover:bg-white/10 focus:ring-white"
    };

    const sizes = {
        sm: "text-xs md:text-sm px-3.5 py-1.5 gap-1.5",
        md: "text-sm md:text-base px-5 py-2.5 gap-2",
        lg: "text-base md:text-lg px-7 py-3.5 gap-2.5"
    };

    const combinedClasses = `${baseClasses} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

    const content = (
        <>
            {Icon && iconPosition === 'start' && <Icon className="w-4 h-4 md:w-5 md:h-5 shrink-0" />}
            <span>{children}</span>
            {Icon && iconPosition === 'end' && <Icon className="w-4 h-4 md:w-5 md:h-5 shrink-0" />}
        </>
    );

    if (to) {
        return (
            <Link to={to} className={combinedClasses}>
                {content}
            </Link>
        );
    }

    if (href) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClasses}>
                {content}
            </a>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={combinedClasses}
        >
            {content}
        </button>
    );
};
