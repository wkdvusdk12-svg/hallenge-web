import React from 'react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-brand-black">
            {/* Spotlight Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-neon-green/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full border border-brand-neon-green/30 text-brand-neon-green text-sm font-bold mb-6 bg-brand-neon-green/5">
                        3기 모집 중 (선착순 마감)
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-8 tracking-tight"
                >
                    2026년,<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                        읽기만 하는 죽은 신앙은
                    </span><br />
                    <span className="text-brand-neon-green">끝났습니다.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
                >
                    성경 1독을 넘어, 당신의 습관과 인생을 송두리째 뜯어고칠<br className="hidden md:block" />
                    가장 독하고, 가장 확실한 6개월.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                >
                    <Button className="animate-pulse-slow">
                        바이블 체인저 3기 합류하기
                        <ArrowRight className="w-5 h-5" />
                    </Button>
                </motion.div>
            </div>

            {/* Background Grid or Texture */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
        </section>
    );
};

export default HeroSection;
