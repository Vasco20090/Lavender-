import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Our Story', 'Menu', 'Cheesecakes', 'Visit Us'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-lavender-bg/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="font-serif text-3xl tracking-wide text-lavender-dark italic">
          Lavender
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className="font-sans text-sm tracking-widest uppercase text-lavender-text/80 hover:text-lavender-primary transition-colors"
            >
              {item}
            </a>
          ))}
          <a href="#order" className="px-6 py-2.5 rounded-full border border-lavender-primary text-lavender-dark hover:bg-lavender-primary hover:text-white transition-all duration-300 font-sans text-sm tracking-widest uppercase">
            Order Online
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-lavender-dark hover:text-lavender-primary transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-lavender-light border-t border-lavender-primary/20 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col px-6 py-6 space-y-4">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-2xl text-lavender-text hover:text-gold transition-colors"
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 mt-4 border-t border-lavender-light">
                <a 
                  href="#order"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-block px-8 py-3 rounded-full bg-lavender-primary text-white text-sm tracking-widest uppercase text-center w-full"
                >
                  Order Online
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
