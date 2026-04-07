import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureSplit from './components/FeatureSplit';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <FeatureSplit />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
