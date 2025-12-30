import React from 'react';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import SecretWeaponSection from './components/SecretWeaponSection';
import SystemSection from './components/SystemSection';
import BenefitSection from './components/BenefitSection';
import FilteringSection from './components/FilteringSection';
import CTASection from './components/CTASection';

function App() {
  return (
    <main className="bg-brand-black min-h-screen text-white selection:bg-brand-neon-green selection:text-black">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <SecretWeaponSection />
      <SystemSection />
      <BenefitSection />
      <FilteringSection />
      <CTASection />
    </main>
  );
}

export default App;
