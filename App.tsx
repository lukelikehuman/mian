
import React from 'react';
import Hero from './components/Hero';
import BrandValues from './components/BrandValues';
import GradingGuide from './components/GradingGuide';
import ScienceSection from './components/ScienceSection';
import QualityTrust from './components/QualityTrust';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

const App: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden bg-honey-cream selection:bg-honey-gold/30">
      <Hero />
      <BrandValues />
      <ScienceSection />
      <GradingGuide />
      <QualityTrust />
      <FAQ />
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default App;
