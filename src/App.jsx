import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import MarqueeBand from './components/MarqueeBand';
import WorkSection from './components/WorkSection';
import AboutSection from './components/AboutSection';
import DarkStripBanner from './components/DarkStripBanner';
import SkillsSection from './components/SkillsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] relative">
      <CursorGlow />
      <NavBar />
      <main>
        <HeroSection />
        <MarqueeBand />
        <WorkSection />
        <AboutSection />
        <DarkStripBanner />
        <SkillsSection />
        <CertificationsSection />
        <MarqueeBand />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
