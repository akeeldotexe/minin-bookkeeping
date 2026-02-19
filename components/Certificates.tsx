import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const CREDENTIALS = [
    {
        title: 'Chartered Accountant',
        image: 'https://i.postimg.cc/J73D165n/1624939589297.jpg'
    },
    {
        title: 'QuickBooks ProAdvisor',
        image: 'https://i.postimg.cc/wTdX2R0W/QBOnline-Proadvisor.jpg'
    },
    {
        title: 'Xero Certified',
        image: 'https://i.postimg.cc/yYVJWmLh/xero-certificate-1-2048.webp'
    }
];

const Certificates: React.FC = () => {
  return (
    <section id="credentials" className="w-full py-24 px-6 md:px-12 bg-cream">
       <div className="mb-16">
            <div className="border border-black rounded-full px-6 py-2 inline-block text-sm font-semibold uppercase tracking-wide mb-8">
                Credentials
            </div>
       </div>

       <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
            <div className="lg:w-1/3 flex flex-col justify-between">
                <div>
                     <h2 className="font-display font-bold text-5xl md:text-7xl uppercase leading-[0.9] mb-8">
                        Trusted<br/>Expertise<br/>& Security
                    </h2>
                    <p className="text-sm text-gray-600 max-w-xs leading-relaxed">
                        We prioritize data protection and professional standards. Our team follows international best practices.
                    </p>
                </div>
                
                <div className="mt-12 hidden lg:block">
                     <div className="font-handwriting text-2xl text-purple-700 -rotate-6 mb-6">Your data<br/>is safe</div>
                     <div className="flex gap-4">
                         <button className="w-12 h-12 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <button className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors">
                            <ArrowRight className="w-5 h-5" />
                        </button>
                     </div>
                </div>
            </div>

            <div className="flex-1 flex gap-8 overflow-x-auto no-scrollbar pb-12 snap-x">
                {CREDENTIALS.map((cred, i) => (
                    <motion.div 
                        key={i}
                        className="min-w-[85vw] sm:min-w-[400px] snap-start"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.2 }}
                    >
                         <div className="bg-white p-8 h-[500px] shadow-lg flex flex-col items-center justify-center text-center border border-gray-100 relative group transition-transform hover:-translate-y-2 duration-300 overflow-hidden">
                             <div className="w-full h-full flex items-center justify-center p-4">
                                <img 
                                    src={cred.image} 
                                    alt={cred.title}
                                    className="w-full h-full object-contain"
                                />
                             </div>
                             
                            <div className="absolute bottom-4 left-0 w-full text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold">{cred.title}</span>
                            </div>
                         </div>
                    </motion.div>
                ))}
            </div>
       </div>
    </section>
  );
};

export default Certificates;