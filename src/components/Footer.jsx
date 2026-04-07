import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-lavender-bg pt-12 pb-10 relative">
      {/* Soft disappearing edge line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-lavender-primary/30 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h4 className="font-serif text-4xl italic text-lavender-dark mb-6">Lavender</h4>
            <p className="font-sans font-light text-lavender-text/70 max-w-sm leading-relaxed mb-8">
              An aesthetic haven for pastry lovers. We believe in the calming power of mindful baking and botanical infusions.
            </p>
            <div className="font-sans text-sm text-lavender-dark tracking-widest uppercase">
              Follow Us on Instagram
            </div>
          </div>
          
          <div>
            <h5 className="font-serif text-2xl text-lavender-dark mb-6">Visit Us</h5>
            <div className="font-sans font-light text-sm text-lavender-text/70 space-y-2 leading-relaxed">
              <p>123 Calm Blossom Avenue</p>
              <p>Seattle, WA 98101</p>
              <br/>
              <p className="text-lavender-dark font-medium">Tuesday – Sunday</p>
              <p>8:00 AM – 4:00 PM</p>
            </div>
          </div>
          
          <div>
            <h5 className="font-serif text-2xl text-lavender-dark mb-6">Connect</h5>
            <ul className="font-sans font-light text-sm text-lavender-text/70 space-y-4">
               <li><a href="#" className="hover:text-lavender-primary transition-colors">hello@lavendercafe.com</a></li>
               <li><a href="#" className="hover:text-lavender-primary transition-colors">(555) 123-4567</a></li>
               <li className="pt-4"><a href="#" className="underline underline-offset-4 decoration-lavender-light hover:text-lavender-primary transition-colors">Careers</a></li>
               <li><a href="#" className="underline underline-offset-4 decoration-lavender-light hover:text-lavender-primary transition-colors">Wholesale</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-lavender-light/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans tracking-widest uppercase text-lavender-text/50">
          <p>© {new Date().getFullYear()} Lavender Bakery & Cafe</p>
          <div className="flex space-x-6">
             <a href="#" className="hover:text-lavender-primary transition-colors">Privacy</a>
             <a href="#" className="hover:text-lavender-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
