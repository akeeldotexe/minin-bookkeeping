import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../constants';
import { X } from 'lucide-react';

const Header: React.FC = () => {
  const [time, setTime] = useState<string>('');
  const [location, setLocation] = useState<string>('LOCAL TIME');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Set location based on user's timezone
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        // Extract city from timezone (e.g., "America/New_York" -> "NEW YORK")
        const city = tz.split('/').pop()?.replace(/_/g, ' ').toUpperCase();
        if (city) setLocation(city);
      }
    } catch (e) {
      console.error("Could not determine location", e);
    }

    const updateTime = () => {
      const now = new Date();
      // Show local time
      setTime(now.toLocaleTimeString('en-GB', { 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
      }).toLowerCase());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="w-full px-6 md:px-12 py-6 flex justify-between items-center bg-transparent relative z-50">
        {/* Time - Hidden on Mobile */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{location}</span>
            <span className="text-sm font-medium">{time}</span>
          </div>
        </div>

        {/* Logo - Centered */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
           <img 
             src="https://i.postimg.cc/pVqfsjH2/Accountantsclub-logo-(1584-x-396-px)-(700-x-200-px).png" 
             alt="Minin Bookkeeping" 
             className="h-14 sm:h-16 md:h-24 w-auto max-w-[60vw] md:max-w-none object-contain" 
           />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-8 ml-auto md:ml-0">
          <a 
            href="#contact" 
            onClick={scrollToContact}
            className="hidden md:block text-xs font-bold uppercase tracking-widest border-b border-black pb-0.5 hover:opacity-60 transition-opacity"
          >
            Contact
          </a>
          
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden w-8 h-8 rounded-full bg-black/5 flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-black/10 transition-colors z-50"
          >
            <div className="w-4 h-0.5 bg-black"></div>
            <div className="w-4 h-0.5 bg-black"></div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-cream z-[60] flex flex-col items-center justify-center"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors"
            >
              <X className="w-6 h-6 text-charcoal" />
            </button>

            <nav className="flex flex-col items-center gap-6">
              {NAV_ITEMS.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-display font-bold text-4xl uppercase tracking-tighter text-charcoal hover:text-maroon transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.5 }}
                className="mt-8 flex flex-col items-center gap-2 opacity-50"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest">{location}</span>
                <span className="text-sm font-medium">{time}</span>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;