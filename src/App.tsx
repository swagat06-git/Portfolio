import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { OtherProjects } from './components/OtherProjects';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { TechStackSection } from './components/TechStackSection';
import { MilestonesSection } from './components/MilestonesSection';
import { ContactFooter } from './components/ContactFooter';
import { InteractiveGradient } from './components/InteractiveGradient';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-black">
        {/* Global Framer Interactive Animated Gradient Background */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 opacity-40 pointer-events-none"
        >
          <InteractiveGradient
            colors={{
              color1: '#31EC56',
              color2: '#EF036C',
              color3: '#EE72F8',
            }}
            backgroundColor="#FFFFFF"
            loopDuration={16}
            orbitRadius={28}
            followStrength={0.42}
            blur={72}
            brightness={1.03}
            radius={0}
            hoverReturn="Smooth"
            globalTrack
          />
        </div>

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <FeaturedProjects />
            <OtherProjects />
            <AboutSection />
            <EducationSection />
            <TechStackSection />
            <MilestonesSection />
          </main>
          <ContactFooter />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
