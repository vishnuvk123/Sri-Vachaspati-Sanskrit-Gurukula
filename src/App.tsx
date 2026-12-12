import React, { useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'motion/react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './hooks/useLanguage';
import { SeoHead } from './components/SeoHead/SeoHead';
import { MainLayout } from './layouts/MainLayout';
import { HeroSection } from './sections/Hero/HeroSection';
import { AboutSection } from './sections/About/AboutSection';
import { EducationSection } from './sections/Education/EducationSection';
import { CareerSection } from './sections/Career/CareerSection';
import { LiteraryWorksSection } from './sections/LiteraryWorks/LiteraryWorksSection';
import { TheatreSection } from './sections/Theatre/TheatreSection';
import { MediaSection } from './sections/Media/MediaSection';
import { AwardsSection } from './sections/Awards/AwardsSection';
import { AnthologiesSection } from './sections/Anthologies/AnthologiesSection';
import { GallerySection } from './sections/Gallery/GallerySection';
import { ContactSection } from './sections/Contact/ContactSection';

const PortfolioHomePage: React.FC = () => {
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }
  }, []);

  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <CareerSection />
      <LiteraryWorksSection />
      <TheatreSection />
      <MediaSection />
      <AwardsSection />
      <AnthologiesSection />
      <GallerySection />
      <ContactSection />
    </MainLayout>
  );
};

export const App: React.FC = () => {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <SeoHead />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<PortfolioHomePage />} />
              <Route path="*" element={<PortfolioHomePage />} />
            </Routes>
          </BrowserRouter>
        </LanguageProvider>
      </MotionConfig>
    </HelmetProvider>
  );
};

export default App;
