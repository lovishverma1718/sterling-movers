import React, { useEffect } from 'react';
import { SiteHeader } from '@/components/common/SiteHeader';
import { SiteFooter } from '@/components/common/SiteFooter';
import { HeroSection } from '@/components/home/HeroSection';
import { TrustStrip } from '@/components/home/TrustStrip';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { ImageStorySection } from '@/components/home/ImageStorySection';
import { WhySterling } from '@/components/home/WhySterling';
import { MovingProcess } from '@/components/home/MovingProcess';
import { ServiceArea } from '@/components/home/ServiceArea';
import { QuoteCTA } from '@/components/home/QuoteCTA';

export const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = 'Sterling Movers Inc. | Moving & Relocation Services in Edmonton';
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Sticky Header */}
      <SiteHeader />

      <main className="flex-grow">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. Trust Principles */}
        <TrustStrip />

        {/* 4. Services Preview */}
        <ServicesPreview />

        {/* 5. Care / Handling Editorial Section */}
        <ImageStorySection />

        {/* 6. Why Sterling (Team Photo & Trust Cards) */}
        <WhySterling />

        {/* 7. Moving Process (Sticky visual + 4 steps) */}
        <MovingProcess />

        {/* 8. Edmonton Service Area */}
        <ServiceArea />

        {/* 9. Final Quote CTA */}
        <QuoteCTA />
      </main>

      {/* 10. Footer */}
      <SiteFooter />
    </div>
  );
};
