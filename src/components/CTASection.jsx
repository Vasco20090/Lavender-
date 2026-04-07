import React from 'react';
import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section id="order" className="relative py-32 bg-lavender-dark overflow-hidden">
      {/* Background Image layer */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2671&auto=format&fit=crop" 
          alt="Coffee and floral aesthetic background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-lavender-dark/80 mix-blend-multiply"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-sans text-xs tracking-[0.3em] uppercase text-lavender-light mb-6 block"
        >
          Let's share a moment
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl text-white mb-8"
        >
          Ready to taste <br /> <span className="italic text-gold">serenity?</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-sans font-light text-lg text-white/80 max-w-xl mx-auto mb-12"
        >
          Visit our cozy cafe to experience the calming aroma of fresh pastries, or order your custom celebration cake online today.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-6"
        >
          <button className="bg-gold text-lavender-dark hover:bg-yellow-500 px-10 py-4 rounded-full font-sans text-sm tracking-widest uppercase transition-colors duration-300 w-full sm:w-auto shadow-xl">
            Order Online
          </button>
          <button className="bg-transparent text-gold border border-gold/50 hover:bg-gold/10 px-10 py-4 rounded-full font-sans text-sm tracking-widest uppercase transition-colors duration-300 w-full sm:w-auto">
            Find Our Location
          </button>
        </motion.div>
      </div>
    </section>
  );
}
