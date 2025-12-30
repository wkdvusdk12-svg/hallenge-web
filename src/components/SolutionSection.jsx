import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import { BookOpen, Zap, Trophy } from 'lucide-react';

const SolutionSection = () => {
    const values = [
        {
            icon: <BookOpen className="w-12 h-12 text-brand-neon-green" />,
            title: "Change Standard",
            desc: "세상의 방식이 아닌 말씀의 기준으로",
        },
        {
            icon: <Zap className="w-12 h-12 text-brand-neon-green" />,
            title: "Change Habit",
            desc: "작심삼일 의지를 이기는 시스템으로",
        },
        {
            icon: <Trophy className="w-12 h-12 text-brand-neon-green" />,
            title: "Change Life",
            desc: "6개월 뒤, 완전히 달라진 나",
        },
    ];

    return (
        <Section className="bg-black relative">
            {/* Glowing Border Effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-neon-green to-transparent opacity-50" />

            <div className="text-center mb-20">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-black mb-6"
                >
                    Reader<span className="text-gray-500 text-2xl md:text-4xl font-bold align-middle mx-2">(읽는 자)</span>를 넘어<br />
                    <span className="text-brand-neon-green">Changer</span><span className="text-gray-500 text-2xl md:text-4xl font-bold align-middle mx-2">(바꾸는 자)</span>가 되십시오.
                </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {values.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="bg-brand-dark-grey p-8 rounded-2xl border border-gray-800 hover:border-brand-neon-green transition-colors duration-300 group"
                    >
                        <div className="bg-black/50 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                            {item.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-white">{item.title}</h3>
                        <p className="text-gray-400">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};

export default SolutionSection;
