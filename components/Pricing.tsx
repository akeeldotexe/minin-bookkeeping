import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

type PricingOption = 'none' | 'no-file' | 'has-file';

const Pricing: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<PricingOption>('none');

  const toggleOption = (option: PricingOption) => {
    setSelectedOption(selectedOption === option ? 'none' : option);
  };

  return (
    <section id="pricing" className="w-full py-16 md:py-32 px-4 sm:px-8 md:px-12 lg:px-20 bg-white flex flex-col items-center overflow-hidden">
      
      <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.9] text-center mb-12 md:mb-24 px-4">
        One simple,<br /> affordable price
      </h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 lg:gap-32 mb-16 md:mb-24 w-full">
        {/* Price Display - Updated for Mobile Visibility */}
        <div className="flex flex-col items-center text-center relative">
          
          {/* Flat Rate Tag */}
          <div className="absolute top-0 -right-2 md:top-4 md:-right-6 rotate-12 bg-charcoal text-white text-[10px] md:text-xs font-bold px-3 py-1 uppercase tracking-wider shadow-sm z-10">
            Flat Rate
          </div>

          <div className="flex items-center justify-center leading-none">
            <span className="font-display font-bold text-[32vw] sm:text-[12rem] lg:text-[15rem] tracking-tighter text-maroon leading-[0.8]">
              $50
            </span>
          </div>
          
          {/* Highlighted Per Month Badge */}
          <div className="relative z-10 -mt-4 sm:-mt-6 md:-mt-10 transform -rotate-2">
             <span className="bg-lime px-4 py-1 md:px-6 md:py-2 text-maroon font-display font-bold text-lg md:text-2xl uppercase tracking-widest shadow-sm rounded-sm">
                Per Month
             </span>
          </div>
        </div>

        {/* Features Box */}
        <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-6 w-full max-w-[320px] md:max-w-none md:w-auto">
          {[
            'No Pricing Tiers',
            'No Contracts',
            'No Hidden Fees'
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <X className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" strokeWidth={3} />
              </div>
              <span className="font-bold text-gray-800 uppercase tracking-tight text-xs sm:text-sm md:text-base">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Catch Up Section - Theme Colors */}
      <div className="w-full max-w-4xl flex flex-col items-center">
        <div className="bg-maroon/5 text-maroon px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6 border border-maroon/10">
          Flexible Catch-Up
        </div>

        <h3 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-center mb-4 uppercase tracking-tight text-charcoal">
          Behind on your bookkeeping?
        </h3>
        <p className="text-gray-500 text-sm sm:text-base text-center mb-10 max-w-lg leading-relaxed px-4">
          We offer special discounted rates to get you back on track.
        </p>

        {/* Toggle Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 w-full px-2">
          <button
            onClick={() => toggleOption('no-file')}
            className={`px-6 py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border-2 text-center ${
              selectedOption === 'no-file' 
                ? 'bg-maroon border-maroon text-white shadow-lg scale-[1.02]' 
                : 'bg-transparent border-gray-200 text-gray-500 hover:border-maroon/20 hover:text-maroon'
            }`}
          >
            I don't have a QuickBooks file
          </button>
          <button
            onClick={() => toggleOption('has-file')}
            className={`px-6 py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border-2 text-center ${
              selectedOption === 'has-file' 
                ? 'bg-maroon border-maroon text-white shadow-lg scale-[1.02]' 
                : 'bg-transparent border-gray-200 text-gray-500 hover:border-maroon/20 hover:text-maroon'
            }`}
          >
            I have a QuickBooks file
          </button>
        </div>

        {/* Content Card */}
        <AnimatePresence>
            {selectedOption !== 'none' && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="w-full overflow-hidden px-2"
                >
                    <div className="bg-maroon rounded-2xl p-8 sm:p-14 text-white relative overflow-hidden min-h-[200px] shadow-xl">
                         {/* Optional background decoration */}
                         <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>

                         <AnimatePresence mode='wait'>
                            {selectedOption === 'no-file' && (
                              <motion.div
                                key="no-file"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="flex flex-col sm:flex-row items-center gap-6 relative z-10 text-center sm:text-left"
                              >
                                 <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-lime font-display text-2xl font-bold">+</div>
                                 <p className="text-lg sm:text-xl leading-relaxed font-light">
                                    We'll create a QuickBooks file for you and bring it up-to-date for <span className="font-bold text-lime">$200/mth (20% discount)</span> for each month you are behind.
                                 </p>
                              </motion.div>
                            )}

                            {selectedOption === 'has-file' && (
                              <motion.div
                                key="has-file"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="flex flex-col gap-8 relative z-10 w-full"
                              >
                                 <div className="flex items-start gap-5">
                                    <div className="w-8 h-8 rounded-full bg-lime/20 text-lime border border-lime/30 flex items-center justify-center shrink-0 font-bold text-sm">1</div>
                                    <p className="text-base sm:text-lg leading-relaxed font-light">
                                        We'll review your QuickBooks file to make sure everything is complete and accurate for <span className="font-bold text-lime">$200/mth (20% discount)</span> for each month we work on.
                                    </p>
                                 </div>
                                 
                                 <div className="w-full h-px bg-white/10"></div>

                                 <div className="flex items-start gap-5">
                                    <div className="w-8 h-8 rounded-full bg-lime/20 text-lime border border-lime/30 flex items-center justify-center shrink-0 font-bold text-sm">2</div>
                                    <p className="text-base sm:text-lg leading-relaxed font-light">
                                        We'll further discount our rate down to <span className="font-bold text-lime">$100/mth</span> for any months that are already mostly complete (require less than 20 transactions to be entered by us) but still need to be reviewed and finalized.
                                    </p>
                                 </div>
                              </motion.div>
                            )}
                         </AnimatePresence>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Pricing;