import React from 'react';
import { motion } from 'framer-motion';
import { STRATEGIES } from '../constants';

const Strategy: React.FC = () => {
  return (
    <section id="services" className="w-full py-20 md:py-32 px-4 sm:px-8 md:px-12 lg:px-20 bg-cream">
      {/* Header Section - Left Aligned */}
      <div className="flex flex-col gap-8 mb-16 md:mb-24">
        <div>
           <div className="border border-black rounded-full px-6 py-2 inline-block text-xs sm:text-sm font-semibold uppercase tracking-wide bg-transparent hover:bg-black hover:text-white transition-colors cursor-default">
            Services
           </div>
        </div>
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl uppercase leading-[0.9] tracking-tighter text-maroon break-words w-full"
        >
          Comprehensive<br />Bookkeeping
        </motion.h2>
      </div>

      {/* Services List */}
      <div className="flex flex-col border-t border-black/10">
        {STRATEGIES.map((item, index) => (
            <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="grid grid-cols-1 md:grid-cols-[60px_1fr_1.2fr] lg:grid-cols-[100px_1.5fr_1fr] gap-4 md:gap-12 py-10 md:py-14 border-b border-black/10 group hover:bg-white transition-all duration-300 px-2 md:px-6 -mx-2 md:-mx-6 rounded-sm"
            >
                <span className="text-xs md:text-sm font-bold pt-2 opacity-40 font-mono">{item.id}</span>
                <h3 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl uppercase tracking-tighter text-charcoal group-hover:text-maroon transition-colors leading-none">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-sm pt-2 md:pt-0">
                    {item.description}
                </p>
            </motion.div>
        ))}
      </div>

      {/* Footer / Quote - Centered */}
      <div className="flex justify-center py-10 md:py-20">
         <div className="flex flex-col items-center text-center gap-6 md:gap-8 max-w-4xl">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-lime animate-pulse shrink-0"></div>
            <p className="font-handwriting text-2xl md:text-5xl leading-tight text-maroon">
                "You are not the problem. Your system is.<br className="hidden md:block"/> We fix it so you can focus on growth."
            </p>
         </div>
      </div>
    </section>
  );
};

export default Strategy;