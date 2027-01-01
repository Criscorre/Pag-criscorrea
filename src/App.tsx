import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { ValueSection } from './components/ValueSection';
import { MethodologySection } from './components/MethodologySection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { CasesSection } from './components/CasesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatAssistant } from './components/ChatAssistant';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <ValueSection />
        <MethodologySection />
        <ServicesSection />
        <AboutSection />
        <CasesSection />
        <ContactSection />
      </main>
      <Footer />
      <ChatAssistant />
    </>
  );
}

export default App;
