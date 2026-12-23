import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { ServicesSection } from './components/ServicesSection';
import { AboutProcessSection } from './components/AboutProcessSection';
import { GallerySection } from './components/GallerySection';
import { CoverageSection } from './components/CoverageSection';
import { TipsReviewsFaqSection } from './components/TipsReviewsFaqSection';
import { QuoteContactSection } from './components/QuoteContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedPickup, setPreselectedPickup] = useState('');

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    if (sections.length === 0) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToQuote = () => {
    const target = document.getElementById('quote');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceQuote = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToQuote();
  };

  const handleSelectAreaQuote = (areaName: string) => {
    setPreselectedPickup(areaName);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#344858]">
      <Navbar onQuoteClick={scrollToQuote} />
      <main className="flex-1">
        <HeroSlider onSelectServiceQuote={handleSelectServiceQuote} />
        <ServicesSection onSelectServiceQuote={handleSelectServiceQuote} />
        <AboutProcessSection />
        <GallerySection />
        <CoverageSection onSelectAreaQuote={handleSelectAreaQuote} />
        <TipsReviewsFaqSection />
        <QuoteContactSection
          preselectedService={preselectedService}
          preselectedPickup={preselectedPickup}
        />
      </main>
      <Footer />
    </div>
  );
}
