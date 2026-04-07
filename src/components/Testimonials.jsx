import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "The lavender cheesecake is an absolute revelation. It's delicate, not too sweet, and purely magical. The atmosphere alone makes me want to visit every Sunday.",
    author: "Elena M.",
  },
  {
    quote: "I ordered a custom birthday cake for my daughter. It was stunningly beautiful with real lavender sprigs. Best aesthetic bakery in town, hands down.",
    author: "Julian T.",
  },
  {
    quote: "A calming oasis. Their pastries melt in your mouth and the lavender tea perfectly rounds off a busy workday. Truly a magnificent experience.",
    author: "Sophie R.",
  }
];

export default function Testimonials() {
  return (
    <section className="pt-12 pb-24 bg-lavender-bg relative">
      <div className="max-w-4xl mx-auto flex items-center justify-center mb-20 opacity-70 relative z-20">
        <div className="w-2/5 h-px bg-gradient-to-r from-transparent to-lavender-primary/30"></div>
        <div className="px-6 text-lavender-primary/50 font-serif text-2xl">❧</div>
        <div className="w-2/5 h-px bg-gradient-to-l from-transparent to-lavender-primary/30"></div>
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         {/* Subtle background circles */}
         <div className="absolute top-1/2 left-10 w-96 h-96 bg-lavender-light rounded-full mix-blend-multiply opacity-20 -translate-y-1/2"></div>
         <div className="absolute top-1/3 right-10 w-64 h-64 bg-lavender-primary rounded-full mix-blend-multiply opacity-10 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-lavender-dark">
            Whispers from our <span className="italic text-lavender-primary">guests</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {testimonials.map((t, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              key={index}
              className="bg-white/60 backdrop-blur-md p-10 rounded-2xl shadow-xl shadow-lavender-dark/5 border border-white"
            >
              <div className="mb-6 text-lavender-primary opacity-50 font-serif text-6xl leading-[0]">
                "
              </div>
              <p className="font-serif text-2xl text-lavender-dark mb-8 leading-snug">
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-lavender-light flex items-center justify-center font-serif italic text-lavender-dark">
                   {t.author.charAt(0)}
                 </div>
                 <span className="font-sans text-sm uppercase tracking-widest text-lavender-text/70 font-medium">
                   {t.author}
                 </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
