import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import HeroSection from './components/HeroSection';
import TrustSignals from './components/TrustSignals';
import ServiceExplorer from './components/ServiceExplorer';
import SuccessMetrics from './components/SuccessMetrics';
import IndustryPathways from './components/IndustryPathways';
import ConsultationCTA from './components/ConsultationCTA';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="main-content">
        <HeroSection />
        <TrustSignals />
        <ServiceExplorer />
        <SuccessMetrics />
        <IndustryPathways />
        <ConsultationCTA />
      </main>

      <Footer />
    </div>
  );
};

export default Homepage;