import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="w-full py-16 md:py-32 flex justify-center items-center overflow-hidden px-4">
      <div className="relative w-[260px] h-[200px] sm:w-[320px] sm:h-[320px] md:w-[400px] md:h-[400px]">
        {/* Black Circle */}
        <motion.div 
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full bg-maroon text-white flex items-center justify-center z-10 mix-blend-multiply"
        >
            <span className="font-handwriting text-lg sm:text-2xl md:text-3xl rotate-[-10deg] text-center leading-tight">Fancy a<br/>consult?</span>
        </motion.div>

        {/* White Circle */}
        <motion.div 
             initial={{ x: 20, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             viewport={{ once: true }}
             className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full border border-black bg-cream flex items-center justify-center z-20"
        >
             <a href="#contact" className="flex items-center gap-1 sm:gap-2 font-bold text-[10px] sm:text-xs md:text-sm uppercase hover:gap-4 transition-all tracking-tighter sm:tracking-normal">
                Consultation <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
             </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;