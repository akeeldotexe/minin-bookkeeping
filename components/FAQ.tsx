import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FAQS } from '../constants';
import { ChevronDown } from 'lucide-react';

const FAQ: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

  return (
    <section className="w-full py-24 px-6 md:px-12 bg-cream">
       <div className="mb-16">
            <div className="border border-black rounded-full px-6 py-2 inline-block text-sm font-semibold uppercase tracking-wide mb-8">
                FAQ
            </div>
       </div>

       <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
            <div className="lg:w-1/3">
                 <h2 className="font-display font-bold text-5xl md:text-7xl uppercase leading-[0.9] mb-8">
                    Frequently Asked<br/>Questions
                </h2>
                <div className="mt-12">
                     <p className="text-sm font-medium mb-2">Need personalized answers?</p>
                     <a href="#contact" className="text-sm font-bold border-b border-black pb-0.5 hover:opacity-70">Let's talk →</a>
                </div>
            </div>

            <div className="flex-1">
                {FAQS.map((faq, index) => (
                    <div key={index} className="border-b border-gray-300 last:border-b-0">
                         <button 
                            onClick={() => toggleAccordion(index)}
                            className="w-full py-6 flex items-center justify-between text-left group hover:bg-gray-100/50 transition-colors"
                        >
                            <h3 className="font-display font-bold text-lg md:text-xl uppercase pr-4">{faq.question}</h3>
                            <motion.div
                                animate={{ rotate: activeIndex === index ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <ChevronDown className="w-5 h-5 opacity-60" />
                            </motion.div>
                        </button>
                        <AnimatePresence>
                            {activeIndex === index && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <p className="pb-8 text-sm md:text-base text-gray-700 leading-relaxed max-w-xl">
                                        {faq.answer}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
       </div>
    </section>
  );
};

export default FAQ;