import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../components/home/AboutSection';
import { FeaturedProjects } from '../components/home/FeaturedProjects';
import { HeroSection } from '../components/home/HeroSection';
import { WebsitesTeaser } from '../components/home/WebsitesTeaser';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { scrollToSection, type SectionState } from '../utils/scroll';

/** Home: o visitante rola e o conteúdo vai sendo revelado — apresentação, destaques e sobre. */
export function Home() {
  const location = useLocation();
  useDocumentTitle();

  // O atalho "Sobre" chega com { section: 'sobre' } e rola até a seção.
  useEffect(() => {
    const section = (location.state as SectionState | null)?.section;
    if (!section) return;
    const frame = requestAnimationFrame(() => scrollToSection(section));
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.state]);

  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <AboutSection />
      <WebsitesTeaser />
    </>
  );
}
