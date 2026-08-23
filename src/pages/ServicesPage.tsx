import React, { useEffect } from 'react';
import { SiteHeader } from '@/components/common/SiteHeader';
import { SiteFooter } from '@/components/common/SiteFooter';
import { ServicesHero } from '@/components/services/ServicesHero';
import { ServiceOverview } from '@/components/services/ServiceOverview';
import { PackingSection } from '@/components/services/PackingSection';
import { HandlingSection } from '@/components/services/HandlingSection';
import { LoadingSection } from '@/components/services/LoadingSection';
import { WhyProfessionalMoving } from '@/components/services/WhyProfessionalMoving';
import { QuoteSection } from '@/components/services/QuoteSection';
import { FAQSection } from '@/components/services/FAQSection';
import { ServicesCTA } from '@/components/services/ServicesCTA';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '@/utils/scrollToSection';

export const ServicesPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Moving Services | Sterling Movers Inc.';
    
    // Check if there is a hash to scroll to upon load
    if (location.hash) {
      setTimeout(() => {
        scrollToSection(location.hash);
      }, 100);
    }
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Sticky Header */}
      <SiteHeader />

      <main className="flex-grow">
        {/* 2. Services Hero */}
        <ServicesHero />

        {/* 3. Service Overview */}
        <ServiceOverview />

        {/* 4. Packing & Preparation */}
        <PackingSection />

        {/* 5. Professional Handling */}
        <HandlingSection />

        {/* 6. Loading & Unloading */}
        <LoadingSection />

        {/* 7. Why Professional Moving */}
        <WhyProfessionalMoving />

        {/* 8. Quote / Inquiry Form (#quote) */}
        <QuoteSection />

        {/* 9. FAQ Section */}
        <FAQSection />

        {/* 10. Final CTA */}
        <ServicesCTA />
      </main>

      {/* 11. Footer */}
      <SiteFooter />
    </div>
  );
};
