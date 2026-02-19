import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Strategy from './components/Strategy';
import Pricing from './components/Pricing';
import About from './components/About';
import Testimonials from './components/Testimonials';
import CaseStudies from './components/CaseStudies';
import Certificates from './components/Certificates';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden selection:bg-lime selection:text-black">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Testimonials />
        <Strategy />
        <Pricing />
        <About />
        <CaseStudies />
        <Certificates />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;