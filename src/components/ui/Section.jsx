import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Section = ({ children, className, id, ...props }) => {
    return (
        <section
            id={id}
            className={twMerge("w-full py-20 px-6 md:px-12 lg:px-24 flex flex-col items-center justify-center relative overflow-hidden", className)}
            {...props}
        >
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full max-w-7xl mx-auto"
            >
                {children}
            </motion.div>
        </section>
    );
};

export default Section;
