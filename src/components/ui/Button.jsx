import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, className, variant = 'primary', ...props }) => {
    const baseStyles = "px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-brand-neon-green text-black hover:bg-white hover:scale-105 shadow-[0_0_20px_rgba(0,255,0,0.3)]",
        secondary: "bg-transparent border-2 border-white text-white hover:bg-white hover:text-black",
        danger: "bg-brand-red text-white hover:bg-red-600",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
