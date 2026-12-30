import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CategoriesSection } from './components/CategoriesSection';
import { BenefitsSection } from './components/BenefitsSection';
import { WorkflowSection } from './components/WorkflowSection';
import { EligibilityAndOnboardingSection } from './components/EligibilityAndOnboardingSection';
import { TransparencyAndFounderSection } from './components/TransparencyAndFounderSection';
import { FaqSection } from './components/FaqSection';
import { CreatorApplicationForm } from './components/CreatorApplicationForm';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#020120]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#020120] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CategoriesSection />
        <BenefitsSection />
        <WorkflowSection />
        <EligibilityAndOnboardingSection />
        <TransparencyAndFounderSection />
        <FaqSection />
        <CreatorApplicationForm />
        <ContactSection />
      </main>

      <Footer />

      <Analytics />
      <SpeedInsights />
      
    </div>
  );
}
