import { useEffect, useState } from 'react';
import { FaqSection } from './components/sections/FaqSection';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { LearningOutcomesSection } from './components/sections/LearningOutcomesSection';
import { Navbar } from './components/layout/Navbar';
import { RegistrationSection } from './components/sections/RegistrationSection';
import { WorkshopDetailsSection } from './components/sections/WorkshopDetailsSection';
import { WhyJoinSection } from './components/sections/WhyJoinSection';
import { CurriculumSection } from './components/sections/CurriculumSection';
import { RoverPlayground } from './components/sections/RoverPlayground';
import { GridPattern } from './components/common/GridPattern';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('kidrove-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('kidrove-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen relative overflow-x-hidden text-ink theme-transition">
      {/* Global decorative background grid */}
      <GridPattern className="opacity-40" />

      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <HeroSection theme={theme} />
        <WorkshopDetailsSection />
        <CurriculumSection />
        <RoverPlayground />
        <LearningOutcomesSection />
        <WhyJoinSection />
        <FaqSection />
        <RegistrationSection />
      </main>
      <Footer />
    </div>
  );
}
