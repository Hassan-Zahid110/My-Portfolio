import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import ProjectsMobile from './components/ProjectsMobile';
import CaseStudySection from './components/CaseStudySection';
import ContactForm from './components/ContactForm';
import SocialMagnet from './components/SocialMagnet';
import { SmoothCursor } from './components/ui/smooth-cursor';
import { ProjectModal } from './components/ProjectModal';
import type { ProjectItem } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);

    // Lenis smooth scroll synced with GSAP ScrollTrigger (matching Deadcoder001/React-Personal-Portfolio)
    const lenis = new Lenis({
      duration: 1.2,
      lerp: 0.05,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
      gsap.ticker.remove(rafCallback);
    };
  }, []);

  return (
    <div className={isMobile ? '' : 'has-smooth-cursor'}>
      {!isMobile && <SmoothCursor />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        {isMobile ? (
          <ProjectsMobile onSelectProject={setSelectedProject} />
        ) : (
          <Projects onSelectProject={setSelectedProject} />
        )}
        <CaseStudySection />
        <ContactForm />
        <SocialMagnet />
      </main>
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
