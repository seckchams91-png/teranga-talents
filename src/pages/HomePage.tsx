import React from 'react';
import { HeroSection } from '../features/home/HeroSection';
import { FeaturedTalentsSection } from '../features/home/FeaturedTalentsSection';
import { HowItWorksSection } from '../features/home/HowItWorksSection';
import { OpportunitiesPreviewSection } from '../features/home/OpportunitiesPreviewSection';
import { EcosystemSection } from '../features/home/EcosystemSection';
import { SenegalMapSection } from '../features/home/SenegalMapSection';
import { RecruitersSection } from '../features/home/RecruitersSection';
import { CallToActionSection } from '../features/home/CallToActionSection';
import { Footer } from '../components/Footer';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <FeaturedTalentsSection />
      <HowItWorksSection />
      <OpportunitiesPreviewSection />
      <EcosystemSection />
      <SenegalMapSection />
      <RecruitersSection />
      <CallToActionSection />
      <Footer />
    </>
  );
};
