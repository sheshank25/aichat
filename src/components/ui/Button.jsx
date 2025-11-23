import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded-2xl font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-gradient-to-r from-[#a8edea] to-[#fed6e3] text-gray-800 shadow-sm hover:shadow-md",
        secondary: "bg-white/50 text-gray-700 hover:bg-white/80",
        ghost: "bg-transparent text-gray-600 hover:bg-black/5",
        icon: "p-3 rounded-full bg-white/50 hover:bg-white/80 aspect-square"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
