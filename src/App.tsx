import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import TargetAudience from './components/TargetAudience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { BenefitsSection } from './components/Benefits';
import { ProcessSection } from './components/Process';
import { TestimonialsSection } from './components/Testimonial';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <BenefitsSection/>
      <ProcessSection/>
      <About />
      <TestimonialsSection/>
      <TargetAudience />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;