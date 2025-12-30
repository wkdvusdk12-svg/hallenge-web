import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import { Gift, Award, Coins } from 'lucide-react';

const BenefitSection = () => {
    const benefits = [
        {
            icon: <Gift className="w-10 h-10 text-brand-gold" />,
            title: "Monthly Reward",
            desc: "성실 참여자 커피 쿠폰 5회",
        },
        {
            icon: <Award className="w-10 h-10 text-brand-gold" />,
            title: "Final Reward",
            desc: "완주 선물 + 수료증 증정",
        },
        {
            icon: <Coins className="w-10 h-10 text-brand-gold" />,
            title: "Point System",
            desc: "현금처럼 쓰는 말씀 포인트",
        },
    ];

    return (
        <Section className="bg-brand-black relative overflow-hidden">
            {/* Gold Glow Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="text-center mb-16 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-5xl font-black text-white"
                >
                    독하게 굴린 만큼,<br />
                    <span className="text-brand-gold">달콤하게 보상합니다.</span>
                </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                {benefits.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="bg-brand-dark-grey/80 backdrop-blur-sm p-8 rounded-2xl border border-brand-gold/30 hover:border-brand-gold transition-colors duration-300 text-center"
                    >
                        <div className="bg-brand-gold/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold text-brand-gold mb-2">{item.title}</h3>
                        <p className="text-gray-300">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};

export default BenefitSection;
