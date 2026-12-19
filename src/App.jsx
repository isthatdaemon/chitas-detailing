import React, { useState } from 'react';
import content from './data/content.json';
import Header from './components/Header';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import About from './components/About';
import Services from './components/Services';
import Packages from './components/Packages';
import Location from './components/Location';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import SeoHead from './components/SeoHead';

export default function App() {
  const [lang, setLang] = useState('ka');
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('chitas-theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const t = content.locales[lang];
  const tiers = content.ceramicTiers[lang];
  const brand = content.brand;

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('chitas-theme', next ? 'dark' : 'light');
      } catch {}
      return next;
    });
  };

  const openContact = (serviceLabel = '') => {
    setSelectedService(serviceLabel);
    setContactOpen(true);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={`min-h-screen antialiased transition-colors duration-300 selection:bg-[#FF3B00] selection:text-white ${
        isDark ? 'bg-neutral-950 text-white' : 'bg-white text-neutral-950'
      }`}
    >
      <SeoHead lang={lang} seo={t.seo} />
      <Header
        t={t}
        brand={brand}
        lang={lang}
        isDark={isDark}
        toggleLang={setLang}
        toggleTheme={toggleTheme}
        scrollToSection={scrollToSection}
        onOpenContact={openContact}
      />

      <main>
        <Hero t={t} isDark={isDark} scrollToSection={scrollToSection} />
        <Showcase t={t} isDark={isDark} onOpenContact={openContact} />
        <About t={t} isDark={isDark} />
        <Services t={t} isDark={isDark} onOpenContact={openContact} />
        <Packages t={t} tiers={tiers} isDark={isDark} onOpenContact={openContact} />
        <Location t={t} brand={brand} isDark={isDark} />
        <Reviews t={t} isDark={isDark} />
      </main>

      <Footer
        t={t}
        brand={brand}
        lang={lang}
        isDark={isDark}
        toggleLang={setLang}
        scrollToSection={scrollToSection}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        t={t}
        brand={brand}
        isDark={isDark}
        selectedService={selectedService}
      />
    </div>
  );
}
