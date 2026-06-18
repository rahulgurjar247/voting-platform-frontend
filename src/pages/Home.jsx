import React from 'react';
import HeroSection from '../components/home/HeroSection';
import Features from '../components/home/Features';
import TrustIndicators from '../components/home/TrustIndicators';
import About from './About';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <TrustIndicators />
      <About />
      <Features />
    </div>
  );
};

export default Home;
