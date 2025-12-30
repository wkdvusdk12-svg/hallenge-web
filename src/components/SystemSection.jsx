import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import { CheckCircle2, Phone, RotateCcw } from 'lucide-react';

const SystemSection = () => {
    const systems = [
        {
            icon: <CheckCircle2 className="w-8 h-8 text-black" />,
            title: "Daily Guide",
            desc: "매일 아침 가이드북 제공",
        },
        {
            icon: <Phone className="w-8 h-8 text-black" />,
            title: "Strict Care",
            desc: "진도 밀리면 전화 & 줌 소집",
        },
        {
            icon: <RotateCcw className="w-8 h-8 text-black" />,
            title: "Re-Try System",
            desc: "실패 시 다음 기수 무료 재참가",
        },
    ];

    return (
        <Section className="bg-white text-black">
            <div className="text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-black mb-6"
                >
                    의지박약? 작심삼일?<br />
                    <span className="text-brand-red">여기선 불가능합니다.</span>
                </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {systems.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="bg-gray-100 p-8 rounded-2xl border-2 border-black hover:bg-brand-neon-green transition-colors duration-300 group"
                    >
                        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-6 border-2 border-black group-hover:scale-110 transition-transform duration-300">
                            {item.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                        <p className="text-gray-600 font-medium group-hover:text-black">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};

export default SystemSection;
