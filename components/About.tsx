import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="w-full bg-maroon text-cream py-16 md:py-28 px-6 md:px-12 lg:px-20 rounded-[2rem] md:rounded-[3rem] overflow-hidden relative mb-12 mx-auto max-w-[98%]">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%">
            <pattern id="circle-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="16" stroke="white" strokeWidth="1" fill="none" />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#circle-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-32 items-start">
        <div className="w-full lg:w-auto">
             <div className="border border-cream/30 rounded-full px-6 py-2 inline-block text-sm font-semibold uppercase tracking-wide mb-8 lg:mb-0">
                About Us
           </div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Box */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
            >
                <div className="bg-lime aspect-[4/5] w-full max-w-sm mx-auto md:mx-0 overflow-hidden rounded-sm shadow-xl">
                    <img 
                        src="https://i.postimg.cc/D0vZNhDP/unwatermarked-Gemini-Generated-Image-ws24d2ws24d2ws24.webp" 
                        alt="Team Collaboration" 
                        className="w-full h-full object-cover mix-blend-multiply contrast-125 grayscale hover:grayscale-0 transition-all duration-700"
                    />
                </div>
                <div className="mt-8 text-xs md:text-sm opacity-80 font-mono space-y-1">
                    <p><span className="opacity-40">Base:</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Colombo, Sri Lanka</p>
                    <p><span className="opacity-40">Email:</span> &nbsp;&nbsp;&nbsp;&nbsp;contact@mininbookkeeping.com</p>
                </div>
            </motion.div>

            {/* Content Box */}
            <div className="flex flex-col gap-6 md:gap-8">
                <motion.h2 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="font-display font-bold text-5xl md:text-6xl lg:text-7xl uppercase leading-[0.9]"
                >
                    World-Class<br/>Expertise,<br/>Global Reach
                </motion.h2>

                <p className="text-sm md:text-base opacity-90 leading-relaxed max-w-md">
                    We are Minin Bookkeeping. Based in Sri Lanka, our team includes Chartered Accountants and Big Four–experienced auditors. We provide world-class expertise at an affordable, transparent price.
                </p>

                <div className="mt-2">
                    <h3 className="font-display font-bold text-lg md:text-xl uppercase mb-4 text-lime">Core Strengths</h3>
                    <ul className="grid grid-cols-1 gap-3 text-sm opacity-90 list-none">
                        {[
                          'Chartered Accountant led team',
                          'QuickBooks Online & Xero Experts',
                          'Data Protection & Confidentiality',
                          'Time Zone Advantage'
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-lime"></span>
                            {item}
                          </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;