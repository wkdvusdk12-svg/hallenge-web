import React from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
    return (
        <section className="w-full py-24 px-6 bg-brand-black relative overflow-hidden flex flex-col items-center justify-center text-center">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-neon-green/10 to-transparent pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-4xl mx-auto"
            >
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
                    지금 신청하지 않으면,<br />
                    당신의 내일은 <span className="text-gray-500 line-through decoration-brand-red decoration-4">오늘과 똑같습니다.</span>
                </h2>

                <div className="bg-brand-dark-grey/80 backdrop-blur-md p-8 rounded-3xl border border-gray-700 inline-block mb-12">
                    <p className="text-gray-400 text-lg mb-2">6개월 인생 개조 프로젝트</p>
                    <div className="flex items-baseline justify-center gap-4">
                        <span className="text-gray-500 line-through text-2xl">월 100,000원</span>
                        <span className="text-5xl font-black text-white">월 40,000원</span>
                    </div>
                    <p className="text-brand-neon-green text-sm font-bold mt-2">하루 1,300원으로 인생을 바꾸십시오.</p>
                </div>

                <div className="flex flex-col items-center gap-4">
                    <Button className="w-full md:w-auto text-xl py-6 px-12 animate-pulse-slow shadow-[0_0_40px_rgba(0,255,0,0.4)]">
                        인생 바꾸러 가기 (신청서 작성)
                        <ArrowRight className="w-6 h-6" />
                    </Button>
                    <p className="text-gray-500 text-sm">3기 모집 마감까지 D-3</p>
                </div>
            </motion.div>
        </section>
    );
};

export default CTASection;
