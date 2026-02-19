import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CASE_STUDIES } from '../constants';
import { Plus } from 'lucide-react';

const CaseStudies: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

  return (
    <section id="problems" className="w-full py-24 px-6 md:px-12 bg-cream">
       <div className="mb-16">
            <div className="border border-black rounded-full px-6 py-2 inline-block text-sm font-semibold uppercase tracking-wide mb-8">
                Solutions
            </div>
            <h2 className="font-display font-bold text-5xl md:text-7xl uppercase leading-[0.9]">
                Problems<br/>We Solve
            </h2>
            <p className="mt-8 text-sm max-w-lg opacity-70">
                Running a business should not mean fighting with your books. We fix the accounting problems you're tired of dealing with.
            </p>
       </div>

       <div className="border-t border-black">
        {CASE_STUDIES.map((study, index) => (
            <div key={index} className="border-b border-black">
                <button 
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-8 flex flex-col md:flex-row md:items-center justify-between text-left hover:bg-white transition-colors px-2 gap-4 group"
                >
                    <div className="w-full md:w-1/4 text-xs font-bold uppercase tracking-wider opacity-70">{study.industry}</div>
                    <div className="flex-1 font-display font-bold text-2xl md:text-3xl uppercase tracking-tight">{study.company}</div>
                    <div className="w-8 flex justify-end">
                        <motion.div 
                            animate={{ rotate: activeIndex === index ? 45 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Plus className="w-6 h-6" />
                        </motion.div>
                    </div>
                </button>
                
                <AnimatePresence>
                    {activeIndex === index && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden bg-[#EAE8E0]"
                        >
                            <div className="p-6 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                                <div>
                                    <h4 className="font-bold text-xs uppercase mb-3 opacity-50 tracking-wider">The Problem</h4>
                                    <p className="text-sm leading-relaxed">{study.challenge}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-xs uppercase mb-3 opacity-50 tracking-wider">Our Solution</h4>
                                    <p className="text-sm leading-relaxed">{study.solution}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-xs uppercase mb-3 opacity-50 tracking-wider">The Result</h4>
                                    <p className="text-sm leading-relaxed">{study.result}</p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        ))}
       </div>
    </section>
  );
};

export default CaseStudies;