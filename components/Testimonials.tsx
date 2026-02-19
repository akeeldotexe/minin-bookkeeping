import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="whyminin" className="w-full py-24 px-6 md:px-12 lg:px-20 bg-cream">
      <div className="flex flex-col mb-16 gap-8">
        <div className="border border-black rounded-full px-6 py-2 inline-block text-xs sm:text-sm font-semibold uppercase tracking-wide self-start hover:bg-black hover:text-white transition-colors cursor-default">
          Why Minin
        </div>
        <h2 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl uppercase leading-[0.85] tracking-tighter">
          Why Choose<br />Minin?
        </h2>
      </div>

      {/* Grid Presentation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TESTIMONIALS.map((item, index) => {
          const isFirst = index === 0;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative p-8 md:p-10 flex flex-col justify-between gap-8 md:gap-12 rounded-2xl transition-all duration-500
                ${isFirst 
                  ? 'bg-maroon text-cream shadow-2xl shadow-maroon/20' 
                  : 'bg-white text-charcoal border border-black/5 hover:border-black/10 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1'
                }
                ${index % 2 === 1 ? 'lg:translate-y-12' : ''}
              `}
            >
              {/* Header: Number/Icon and Decoration */}
              <div className="flex items-center justify-between w-full">
                <span className={`font-display text-6xl font-bold leading-none ${isFirst ? 'text-lime' : 'text-maroon'}`}>
                  {index === 0 ? '01' : item.rating}
                </span>
                
                <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-transform duration-500 group-hover:rotate-180 ${
                  isFirst ? 'border-cream/20' : 'border-black/10'
                }`}>
                   <div className={`w-1.5 h-1.5 rounded-full ${isFirst ? 'bg-lime' : 'bg-black'}`}></div>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex flex-col gap-4">
                <p className={`text-lg md:text-xl leading-relaxed font-medium tracking-tight ${
                  isFirst ? 'text-cream/90' : 'text-gray-700'
                }`}>
                  {item.text}
                </p>
              </div>

              {/* Footer: Attribution */}
              <div className={`flex flex-col gap-1 border-t pt-6 transition-colors duration-500 ${
                isFirst ? 'border-cream/10' : 'border-black/5'
              }`}>
                <p className={`font-display font-bold text-xl uppercase tracking-tight ${isFirst ? 'text-lime' : 'text-black'}`}>
                  {item.author}
                </p>
                <p className={`text-xs font-bold uppercase tracking-widest opacity-60 ${isFirst ? 'text-cream' : 'text-black'}`}>
                  {item.role}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Spacer for staggered layout adjustment */}
      <div className="hidden lg:block h-12"></div>
    </section>
  );
};

export default Testimonials;