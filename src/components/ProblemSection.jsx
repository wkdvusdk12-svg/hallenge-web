import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';

const ProblemSection = () => {
    return (
        <Section className="bg-brand-dark-grey text-white">
            <div className="text-center max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-3xl md:text-5xl font-bold leading-tight mb-12 text-gray-300"
                >
                    매년 1월 1일,<br />
                    다이어리에 적힌 '성경 1독'과 '자기계발'.<br />
                    <span className="text-white">지금 당신의 모습은 어떻습니까?</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-black/50 p-8 md:p-12 rounded-2xl border border-gray-800"
                >
                    <p className="text-xl md:text-3xl font-bold text-gray-400 mb-4">
                        "올해는 꼭..." 이라고 다짐했지만,
                    </p>
                    <p className="text-2xl md:text-4xl font-black text-brand-red">
                        그냥 읽기만 해서는<br />
                        아무것도 바뀌지 않습니다.
                    </p>
                </motion.div>
            </div>
        </Section>
    );
};

export default ProblemSection;
