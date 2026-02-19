import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../constants';
import { ArrowRight, Play, X } from 'lucide-react';

const VideoModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md" 
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-6xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl" 
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={onClose} 
              className="absolute top-2 right-2 md:top-4 md:right-4 text-white/70 hover:text-white bg-black/50 p-2 rounded-full z-20"
            >
              <X className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <iframe 
              src="https://player.vimeo.com/video/991810193?autoplay=1&title=0&byline=0&portrait=0" 
              className="w-full h-full" 
              frameBorder="0" 
              allow="autoplay; fullscreen; picture-in-picture" 
              allowFullScreen
              title="Minin Bookkeeping Video"
            ></iframe>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Hero: React.FC = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full pt-8 md:pt-20 pb-12 md:pb-32 px-4 sm:px-8 md:px-12 lg:px-20 flex flex-col lg:flex-row gap-8 lg:gap-24 items-start border-b border-black/10">
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
      
      {/* Left Text & Mobile Layout */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 w-full"
      >
        <h1 className="font-display font-bold text-[13.5vw] xs:text-[12vw] sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.85] uppercase tracking-tighter mb-6 md:mb-16 text-maroon text-center lg:text-left">
          Clear Books.<br />
          Less Stress.<br />
          More Growth.
        </h1>
        
        {/* Mobile: Video inserted here for engagement */}
        <div className="lg:hidden w-full mb-10 relative">
             <div className="flex items-center justify-between mb-3">
                 <p className="font-handwriting text-2xl text-indigo-600 font-bold -rotate-2">
                    Find how it works
                </p>
                <div className="h-px bg-black/10 flex-1 ml-4"></div>
             </div>
             
             <motion.button 
              onClick={() => setIsVideoOpen(true)}
              whileTap={{ scale: 0.98 }}
              className="w-full aspect-video bg-charcoal rounded-xl overflow-hidden flex items-center justify-center relative shadow-xl group"
            >
                <img 
                    src="https://i.postimg.cc/tR8BVYh5/Gemini-Generated-Image-sj51ucsj51ucsj51.png" 
                    alt="Video Thumbnail" 
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                
                <div className="relative z-10 w-16 h-16 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-sm">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center pl-1 shadow-lg">
                       <Play className="w-5 h-5 fill-black text-black" />
                    </div>
                </div>

                <span className="absolute bottom-3 left-4 z-10 font-display text-white text-sm uppercase tracking-widest font-bold bg-black/30 px-2 py-1 rounded backdrop-blur-md">
                    Watch Story
                </span>
            </motion.button>
        </div>

        <div className="flex justify-center lg:justify-start">
            <a 
                href="#contact" 
                onClick={(e) => scrollToSection(e, '#contact')}
                className="inline-flex items-center gap-2 text-base md:text-lg font-bold border-b-2 border-maroon pb-1 text-maroon hover:gap-4 transition-all duration-300 uppercase tracking-tight"
            >
            Start for $50/Month <ArrowRight className="w-5 h-5" />
            </a>
        </div>

        {/* Mobile: Nav Links */}
        <div className="lg:hidden mt-12 grid grid-cols-2 gap-y-4 gap-x-8 border-t border-black/5 pt-8">
            {NAV_ITEMS.map((item) => (
                <a 
                    key={item.label} 
                    href={item.href} 
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="text-sm font-bold uppercase tracking-tight text-charcoal/80 hover:text-maroon transition-colors text-center"
                >
                    {item.label}
                </a>
            ))}
        </div>
      </motion.div>

      {/* Right Content - Desktop Only */}
      <div className="hidden lg:flex flex-1 w-full justify-end">
        <div className="flex flex-col-reverse sm:grid sm:grid-cols-2 lg:flex lg:flex-row gap-10 sm:gap-8 lg:gap-16 items-start w-full">
            
            {/* Column 1: Video & Bio */}
            <div className="flex flex-col gap-6 w-full max-w-full sm:max-w-[320px] relative">
                
                {/* Handwriting Annotation */}
                <motion.div 
                    initial={{ opacity: 0, rotate: -5 }}
                    animate={{ opacity: 1, rotate: -6 }}
                    transition={{ delay: 1, duration: 0.6 }}
                    className="absolute -top-12 -left-4 z-20 pointer-events-none"
                >
                    <p className="font-handwriting text-3xl text-indigo-600 font-bold">
                        Find how it works
                    </p>
                </motion.div>

                <motion.button 
                  onClick={() => setIsVideoOpen(true)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.01 }}
                  className="relative group w-full aspect-video sm:aspect-square bg-charcoal rounded-sm overflow-hidden flex flex-col items-center justify-center gap-4 cursor-pointer shadow-xl"
                >
                    <img 
                        src="https://i.postimg.cc/tR8BVYh5/Gemini-Generated-Image-sj51ucsj51ucsj51.png" 
                        alt="Video Thumbnail" 
                        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    
                    <div className="relative z-10 w-14 h-14 md:w-20 md:h-20 rounded-full border border-white/30 flex items-center justify-center">
                        <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center pl-1">
                           <Play className="w-4 h-4 md:w-5 md:h-5 fill-black text-black" />
                        </div>
                    </div>

                    <span className="relative z-10 font-display text-white text-sm md:text-lg uppercase tracking-widest font-bold">
                        Watch Story
                    </span>
                </motion.button>

                <div className="px-1">
                    <h3 className="font-display font-bold text-xl uppercase tracking-tight">Minin Bookkeeping</h3>
                    <p className="text-sm mt-2 leading-relaxed text-gray-700">
                        Reliable cloud-based bookkeeping for small businesses worldwide. Chartered Accountants delivering Big Four expertise.
                    </p>
                </div>
            </div>

            {/* Column 2: Navigation Links */}
            <nav className="flex flex-col gap-3 sm:gap-4 w-full sm:w-auto px-1 pt-2">
                {NAV_ITEMS.map((item) => (
                    <a 
                        key={item.label} 
                        href={item.href} 
                        onClick={(e) => scrollToSection(e, item.href)}
                        className="text-base font-bold uppercase tracking-tight hover:text-maroon transition-colors py-1"
                    >
                        {item.label}
                    </a>
                ))}
            </nav>

        </div>
      </div>
    </section>
  );
};

export default Hero;