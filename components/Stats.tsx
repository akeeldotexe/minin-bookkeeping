import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../constants';

const Stats: React.FC = () => {
  return (
    <section className="w-full border-b border-black/10 bg-cream">
      
      {/* Mobile View: Horizontal Snap Scroll with Centered Content */}
      <div className="md:hidden w-full py-12 flex overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 gap-4">
        {STATS.map((stat, index) => (
          <div 
            key={index} 
            className="snap-center shrink-0 min-w-[85vw] bg-white border border-black/5 rounded-2xl p-10 shadow-xl shadow-black/5 flex flex-col justify-center items-center text-center relative overflow-hidden group"
          >
            {/* Decorative background element */}
            <div className="absolute -right-4 -top-4 text-gray-50 opacity-50 font-display font-bold text-[150px] leading-none select-none pointer-events-none group-hover:text-maroon/5 transition-colors duration-500">
              {index + 1}
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <h2 className="font-display font-bold text-[5rem] tracking-tighter text-maroon leading-[0.85] mb-6">
                {stat.value}
              </h2>
              <div className="h-0.5 w-12 bg-lime mb-6"></div>
              <p className="text-sm font-bold text-charcoal uppercase tracking-widest max-w-[220px] leading-relaxed opacity-80">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
        {/* Spacer to allow the last card to be centered */}
        <div className="shrink-0 w-2"></div>
      </div>

      {/* Desktop View: Clean Grid (Professional, Expansive) */}
      <div className="hidden md:grid grid-cols-4 divide-x divide-black/10 py-24 px-12 lg:px-20">
        {STATS.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col gap-2 px-8 first:pl-0 last:border-r-0 group cursor-default"
          >
            <h2 className="font-display font-bold text-5xl lg:text-7xl tracking-tighter text-black group-hover:text-maroon transition-colors duration-300 leading-none">
              {stat.value}
            </h2>
            <p className="text-xs lg:text-sm font-bold text-gray-500 uppercase tracking-widest group-hover:text-black transition-colors duration-300">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;