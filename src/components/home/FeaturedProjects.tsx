import { ArrowRight, FolderOpen } from 'lucide-react';
import { getFeaturedProjects } from '../../utils/projects';
import { PageContainer } from '../layout/PageContainer';
import { ProjectGrid } from '../projects/ProjectGrid';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { SectionTitle } from '../ui/SectionTitle';
import styles from './FeaturedProjects.module.css';

/** Quantidade máxima de projetos exibidos na Home. */
const FEATURED_LIMIT = 3;

export function FeaturedProjects() {
  const featured = getFeaturedProjects(FEATURED_LIMIT);

  return (
    <section id="destaques" className={styles.section} aria-labelledby="destaques-titulo">
      <PageContainer size="wide">
        <SectionTitle
          id="destaques-titulo"
          eyebrow="Portfólio"
          title="Projetos em destaque"
          description="Uma seleção dos aplicativos e projetos que desenvolvi. Cada um tem sua própria página com detalhes, imagens e tecnologias."
        />

        {featured.length > 0 ? (
          <ProjectGrid projects={featured} revealOnScroll />
        ) : (
          <EmptyState
            icon={FolderOpen}
            title="Nenhum projeto em destaque ainda"
            description="Marque projetos com featured: true em src/data/projects.ts para exibi-los aqui."
            headingLevel="h3"
          />
        )}

        <div className={styles.bottomAction}>
          <Button to="/projetos" variant="primary" size="lg" icon={ArrowRight} iconPosition="end">
            Explorar todos os projetos
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}
