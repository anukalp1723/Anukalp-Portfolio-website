import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HERO_CONFIG,
  NAV_LINKS,
  PROJECTS,
  type ExpertiseItem,
  type ProjectCaseStudy,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MetricsBar } from './components/MetricsBar';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackStrip } from './components/TechStackStrip';
import { FooterSection } from './components/FooterSection';
import { ContactModal, ExpertiseModal, ProjectCaseModal } from './components/Modals';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [selectedExpertise, setSelectedExpertise] = useState<ExpertiseItem | null>(null);
  const [showAllSkills, setShowAllSkills] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);

  // Initialize Lenis smooth scroll + sync with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active section in viewport for pill navbar highlighting
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.sectionId)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToTarget = (href: string) => {
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (!element) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset: targetId === 'hero' ? 0 : -88 });
    } else {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const featuredProject =
    PROJECTS.find((p) => p.id === HERO_CONFIG.featuredProjectId) ?? PROJECTS[0];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white obsidian-noise">
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToTarget}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        <HeroSection
          onOpenContact={() => setContactOpen(true)}
          onViewWork={() => scrollToTarget('#projects')}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <MetricsBar />

        <ExpertiseSection
          onSelectExpertise={(item) => {
            setShowAllSkills(false);
            setSelectedExpertise(item);
          }}
          onExploreAll={() => {
            setSelectedExpertise(null);
            setShowAllSkills(true);
          }}
        />

        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />

        <TechStackStrip />
      </main>

      <FooterSection
        onOpenContact={() => setContactOpen(true)}
        onNavigate={scrollToTarget}
        onOpenFeatured={() => setSelectedProject(featuredProject)}
      />

      <ProjectCaseModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ExpertiseModal
        item={selectedExpertise}
        showAllSkills={showAllSkills}
        onClose={() => {
          setSelectedExpertise(null);
          setShowAllSkills(false);
        }}
        onSelectItem={(pillar) => {
          setShowAllSkills(false);
          setSelectedExpertise(pillar);
        }}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
