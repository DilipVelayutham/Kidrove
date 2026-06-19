import { FaqSection } from './components/sections/FaqSection';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { LearningOutcomesSection } from './components/sections/LearningOutcomesSection';
import { Navbar } from './components/layout/Navbar';
import { RegistrationSection } from './components/sections/RegistrationSection';
import { WorkshopDetailsSection } from './components/sections/WorkshopDetailsSection';
import { WhyJoinSection } from './components/sections/WhyJoinSection';

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f7fbff] text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <WorkshopDetailsSection />
        <LearningOutcomesSection />
        <WhyJoinSection />
        <FaqSection />
        <RegistrationSection />
      </main>
      <Footer />
    </div>
  );
}
