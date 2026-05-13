import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { DevisSimulator } from './components/DevisSimulator';
import { Portfolio } from './components/Portfolio';
import { WhyMe } from './components/WhyMe';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceForDevis, setSelectedServiceForDevis] = useState<string | undefined>(undefined);
  // Mode clair par défaut (false)
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    // Applique ou supprime la classe 'dark' sur le HTML ou la racine
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleOpenDevis = (serviceName?: string) => {
    if (serviceName) {
      setSelectedServiceForDevis(serviceName);
    }
    const elem = document.getElementById('simulateur');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="min-h-screen transition-colors duration-500 dark:bg-zinc-950 bg-zinc-50 dark:text-zinc-100 text-zinc-900 selection:bg-violet-500 selection:text-white">
      {/* Navbar avec switch */}
      <Navbar 
        onOpenDevis={() => handleOpenDevis()} 
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      {/* Hero Section */}
      <Hero onOpenDevis={() => handleOpenDevis()} />

      {/* Services Showcase */}
      <Services onSelectService={(service) => handleOpenDevis(service)} />

      {/* About Section */}
      <About />

      {/* Interactive Devis / Pricing Estimator */}
      <DevisSimulator initialService={selectedServiceForDevis} />

      {/* Portfolio Showcase */}
      <Portfolio />

      {/* Why Choose Me & FAQ */}
      <WhyMe />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}