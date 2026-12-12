import React from 'react';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { ScrollProgress } from '../components/ScrollProgress/ScrollProgress';
import { BackToTop } from '../components/BackToTop/BackToTop';
import { WhatsAppChatButton } from '../components/WhatsAppChatButton/WhatsAppChatButton';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFDF] text-[#292B28] overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppChatButton />
    </div>
  );
};
