import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    title: "Signature Lavender Cheesecake",
    description: "Our world-renowned, melt-in-your-mouth cheesecake gently infused with culinary lavender sourced from Provence, resting on a buttery graham cracker crust.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Delicate Parisian Puffs",
    description: "Multi-layered, flaky pastry puffs filled with a light, airy cream. Perfectly paired with our artisan blooming teas for a mindful afternoon break.",
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=2664&auto=format&fit=crop"
  },
  {
    title: "Custom Birthday Cakes",
    description: "Celebrate milestones with elegance. We craft minimal, exquisitely decorated cakes tailored to your taste, adorned with fresh, edible blooms.",
    image: "https://images.unsplash.com/photo-1562440499-64c9a111f713?q=80&w=2574&auto=format&fit=crop"
  }
];

export default function FeatureSplit() {
  return (
    <section id="menu" className="pt-12 pb-24 relative">
      {/* Elegant Fading Divider */}
      <div className="max-w-4xl mx-auto flex items-center justify-center mb-20 opacity-70">
        <div className="w-2/5 h-px bg-gradient-to-r from-transparent to-lavender-primary/30"></div>
        <div className="px-6 text-lavender-primary/50 font-serif text-2xl">❧</div>
        <div className="w-2/5 h-px bg-gradient-to-l from-transparent to-lavender-primary/30"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <span className="font-sans text-xs tracking-[0.2em] uppercase text-lavender-primary mb-4 block">
            The Bakery Menu
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-lavender-dark">
            Our Best <span className="italic text-lavender-primary">Sellers</span>
          </h2>
        </div>

        <div className="space-y-32">
          {products.map((product, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16`}
            >
              <div className="w-full md:w-1/2">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-xl"
                >
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-lavender-dark/5 mix-blend-multiply"></div>
                </motion.div>
              </div>
              
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <motion.div
                  initial={{ opacity: 0, x: index % 2 !== 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative"
                >
                  <span className="font-serif text-7xl text-lavender-light opacity-50 pointer-events-none select-none block mb-2 -ml-2">
                    0{index + 1}.
                  </span>
                  <h3 className="font-serif text-4xl text-lavender-dark mb-6 relative z-10">
                    {product.title}
                  </h3>
                  <p className="font-sans font-light text-lg text-lavender-text/80 leading-relaxed pl-6 border-l-2 border-lavender-primary/30 mb-8 relative z-10">
                    {product.description}
                  </p>
                  <button className="flex items-center gap-2 font-sans text-sm tracking-widest uppercase text-lavender-primary hover:text-lavender-dark transition-colors group">
                    Order this item 
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
