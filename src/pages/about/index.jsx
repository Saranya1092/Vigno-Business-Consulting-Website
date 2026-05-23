import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import HeroSection from './components/HeroSection';
import CompanyValues from './components/CompanyValues';
import TeamSection from './components/TeamSection';
import CompanyTimeline from './components/CompanyTimeline';
import CultureSection from './components/CultureSection';
import RecognitionSection from './components/RecognitionSection';
import CareerSection from './components/CareerSection';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="main-content">
        <HeroSection />
        <CompanyValues />
        <TeamSection />
        <CompanyTimeline />
        <CultureSection />
        <RecognitionSection />
        <CareerSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default About;