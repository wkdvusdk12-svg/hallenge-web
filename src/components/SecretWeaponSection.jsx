import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import { FileText, PenTool } from 'lucide-react';

const SecretWeaponSection = () => {
    return (
        <Section className="bg-brand-black">
            <div className="text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-black text-white"
                >
                    당신의 변화를 위한 <span className="text-brand-neon-green">Secret Weapon</span>
                </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {/* Card 1 */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-brand-dark-grey p-10 rounded-3xl border border-gray-800 hover:border-brand-neon-green transition-all duration-300 group"
                >
                    <div className="bg-brand-neon-green/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-neon-green transition-colors duration-300">
                        <FileText className="w-8 h-8 text-brand-neon-green group-hover:text-black transition-colors duration-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Weapon 01.</h3>
                    <h4 className="text-3xl font-black text-brand-neon-green mb-4">크리스천 인사이트 리포트</h4>
                    <p className="text-gray-400 leading-relaxed">
                        세상의 자기계발서를 성경적 시각으로 재해석하여,<br />
                        세상 속에서 크리스천이 승리하는 법을 제시합니다.
                    </p>
                </motion.div>

                {/* Card 2 */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-brand-dark-grey p-10 rounded-3xl border border-gray-800 hover:border-brand-neon-green transition-all duration-300 group"
                >
                    <div className="bg-brand-neon-green/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-neon-green transition-colors duration-300">
                        <PenTool className="w-8 h-8 text-brand-neon-green group-hover:text-black transition-colors duration-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Weapon 02.</h3>
                    <h4 className="text-3xl font-black text-brand-neon-green mb-4">적용 중심의 묵상 발제문</h4>
                    <p className="text-gray-400 leading-relaxed">
                        읽고 끝나는 것이 아니라 삶에 적용하는 실전형 묵상.<br />
                        구체적인 질문으로 당신의 하루를 바꿉니다.
                    </p>
                </motion.div>
            </div>
        </Section>
    );
};

export default SecretWeaponSection;
