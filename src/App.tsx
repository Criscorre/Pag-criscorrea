import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ValueBanner } from './components/ValueBanner';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { PillarsSection } from './components/PillarsSection';
import { MethodologySection } from './components/MethodologySection';
import { ProjectsSection } from './components/ProjectsSection';
import { KnowledgeSection } from './components/KnowledgeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatAssistant } from './components/ChatAssistant';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ValueBanner />
        <AboutSection />
        <ExperienceSection />
        <PillarsSection />
        <MethodologySection />
        <ProjectsSection />
        <KnowledgeSection />
        <ContactSection />
      </main>
      <Footer />
      <ChatAssistant />
    </>
  );
}

export default App;
