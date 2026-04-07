import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-lavender-bg">
      {/* Decorative Blob */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-lavender-light rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col space-y-8"
        >
          <div className="inline-block border border-lavender-primary/30 rounded-full px-4 py-1.5 w-max">
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-lavender-text/70">
              Handcrafted Daily
            </span>
          </div>
          
          <h1 className="font-serif text-6xl md:text-8xl leading-[1.1] text-lavender-dark">
            Taste the <br /> 
            <span className="italic text-lavender-primary">tranquility.</span>
          </h1>
          
          <p className="font-sans text-lg md:text-xl text-lavender-text/80 leading-relaxed max-w-md font-light">
            Every slice of our signature cheesecakes and delicate pastries is infused with the calming essence of organic lavender.
          </p>
          
          <div className="flex items-center gap-6 pt-4">
            <button className="bg-lavender-dark text-white px-8 py-4 rounded-tl-2xl rounded-br-2xl hover:bg-lavender-primary transition-colors duration-300 font-sans text-sm tracking-widest uppercase shadow-lg shadow-lavender-primary/20">
              View Menu
            </button>
            <a href="#about" className="font-serif italic text-xl text-lavender-dark hover:text-lavender-primary transition-colors underline-offset-4 decoration-lavender-light underline">
              Our Story
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          {/* Main aesthetic image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-lg shadow-2xl shadow-lavender-dark/10">
            <img 
              src="https://images.unsplash.com/photo-1557308536-ee471ef2c390?q=80&w=2574&auto=format&fit=crop" 
              alt="Aesthetic cafe setting" 
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000"
            />
          </div>
          
          {/* Floating accent image */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full border-8 border-lavender-bg overflow-hidden shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1542272201-b1ca555f8505?q=80&w=2574&auto=format&fit=crop" 
              alt="Soft pastry" 
              className="object-cover w-full h-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
