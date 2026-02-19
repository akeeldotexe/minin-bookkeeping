import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="w-full px-2 md:px-4 pb-4 overflow-hidden">
        <div className="bg-maroon text-cream rounded-[1.5rem] md:rounded-[3rem] overflow-hidden relative mb-4">
            
            <div className="max-w-7xl mx-auto">
                 {/* Top Section: CTA Form */}
                 <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 px-5 sm:px-10 py-12 md:py-24">
                    {/* Left Section */}
                    <div className="lg:w-1/3 flex flex-col items-start gap-5 md:gap-8">
                         <div className="border border-cream/30 rounded-full px-5 py-1.5 inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                            Contact Us
                        </div>
                        <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl uppercase leading-[0.9] tracking-tighter">
                            Get Your<br/>Books Done
                        </h2>
                    </div>

                    {/* Right: Form */}
                    <div className="flex-1">
                        <p className="text-sm sm:text-base opacity-70 mb-10 md:mb-14 max-w-lg leading-relaxed">
                            Reach out today to discuss your challenges. We'll clean up your messy records and keep them up to date.
                        </p>

                        <form className="flex flex-col gap-8 md:gap-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                <div className="flex flex-col gap-3 group">
                                    <label className="text-xs opacity-50 uppercase tracking-widest font-medium">Name</label>
                                    <input type="text" className="bg-transparent border-b border-cream/20 py-3 md:py-4 focus:outline-none focus:border-cream transition-colors text-lg md:text-xl" />
                                </div>
                                <div className="flex flex-col gap-3 group">
                                    <label className="text-xs opacity-50 uppercase tracking-widest font-medium">Company</label>
                                    <input type="text" className="bg-transparent border-b border-cream/20 py-3 md:py-4 focus:outline-none focus:border-cream transition-colors text-lg md:text-xl" />
                                </div>
                            </div>
                            <div className="flex flex-col gap-3 group">
                                <label className="text-xs opacity-50 uppercase tracking-widest font-medium">Email</label>
                                <input type="email" placeholder="example@gmail.com" className="bg-transparent border-b border-cream/20 py-3 md:py-4 placeholder:opacity-20 focus:outline-none focus:border-cream transition-colors text-lg md:text-xl" />
                            </div>
                             <div className="flex flex-col gap-3 group">
                                <label className="text-xs opacity-50 uppercase tracking-widest font-medium">How can we help?</label>
                                <textarea rows={1} className="bg-transparent border-b border-cream/20 py-3 md:py-4 focus:outline-none focus:border-cream transition-colors resize-none text-lg md:text-xl" />
                            </div>

                            <button type="button" className="self-start md:self-end mt-6 flex items-center gap-3 text-xs sm:text-sm font-bold uppercase border-b border-white pb-1 hover:opacity-70 transition-opacity">
                                Start Consultation <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                 </div>

                 {/* Divider */}
                 <div className="px-5 sm:px-10 w-full">
                     <div className="h-px bg-cream/10 w-full"></div>
                 </div>

                 {/* Bottom Section */}
                 <div className="px-5 sm:px-10 pt-12 md:pt-24 pb-6 md:pb-12">
                     
                     {/* Grid - Moved Up */}
                     <div className="grid grid-cols-1 md:grid-cols-3 text-center md:text-left mb-16 md:mb-24">
                         {/* Col 1: Contact */}
                         <div className="py-4 md:pr-8 flex flex-col gap-2 items-center md:items-start">
                             <p className="text-[10px] uppercase opacity-40 tracking-widest">Contact</p>
                             <div>
                                <p className="text-sm md:text-base font-medium">401-343-0328</p>
                                <p className="text-sm md:text-base font-medium opacity-60">Contact@Mininbookkeeping.com</p>
                             </div>
                         </div>

                         {/* Col 2: Address */}
                         <div className="py-4 md:px-8 flex flex-col gap-2 items-center md:items-start">
                             <p className="text-[10px] uppercase opacity-40 tracking-widest">Office</p>
                             <div>
                                <p className="text-sm md:text-base font-medium">742 Galle Road, Colombo</p>
                                <p className="text-sm md:text-base font-medium opacity-60">03, Sri Lanka 00300</p>
                             </div>
                         </div>

                         {/* Col 3: Links */}
                         <div className="py-4 md:pl-8 flex flex-col gap-2 items-center md:items-start">
                             <p className="text-[10px] uppercase opacity-40 tracking-widest">Legal</p>
                             <div className="flex flex-col gap-1">
                                <a href="#" className="text-sm md:text-base font-medium opacity-60 hover:opacity-100 transition-opacity">Privacy Policy</a>
                                <a href="#" className="text-sm md:text-base font-medium opacity-60 hover:opacity-100 transition-opacity">Accessibility Statement</a>
                             </div>
                         </div>
                     </div>

                     {/* Logo Row - Massive & Bottom Aligned */}
                     <div className="flex items-end justify-center w-full border-t border-cream/10 pt-6 md:pt-10">
                          <img 
                              src="https://i.postimg.cc/pVqfsjH2/Accountantsclub-logo-(1584-x-396-px)-(700-x-200-px).png" 
                              alt="Minin Bookkeeping" 
                              className="w-full h-auto max-h-[120px] md:max-h-[240px] object-contain invert opacity-95" 
                          />
                     </div>
                 </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;