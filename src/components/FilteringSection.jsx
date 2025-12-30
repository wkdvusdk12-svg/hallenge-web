import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import { XCircle, CheckCircle } from 'lucide-react';

const FilteringSection = () => {
    return (
        <Section className="bg-white text-black">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
                {/* Left: Don't Join */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-gray-100 p-12 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-300"
                >
                    <XCircle className="w-20 h-20 text-brand-red mb-6" />
                    <h3 className="text-3xl font-black mb-4 text-brand-red">이런 분은<br />절대 신청하지 마세요.</h3>
                    <ul className="space-y-4 text-lg text-gray-600 font-medium">
                        <li>• 누군가 떠먹여 주기만 바라는 분</li>
                        <li>• 변화할 마음 없이 흉내만 낼 분</li>
                        <li>• 핑계가 습관이 된 분</li>
                    </ul>
                </motion.div>

                {/* Right: Must Join */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-brand-black p-12 flex flex-col items-center justify-center text-center"
                >
                    <CheckCircle className="w-20 h-20 text-brand-neon-green mb-6" />
                    <h3 className="text-3xl font-black mb-4 text-white">이런 분만<br />오세요.</h3>
                    <ul className="space-y-4 text-lg text-gray-300 font-medium">
                        <li>• 진짜 변화를 위해 대가를 지불할 분</li>
                        <li>• 멱살 잡혀서라도 완주할 분</li>
                        <li>• 6개월 뒤, 완전히 다른 삶을 살 분</li>
                    </ul>
                </motion.div>
            </div>
        </Section>
    );
};

export default FilteringSection;
