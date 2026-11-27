import { useParams } from 'react-router-dom';
import { Cpu, FileText, Images, Puzzle, Sparkles, Target, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FeatureList } from '../components/projects/FeatureList';
import { ProjectDetailSection } from '../components/projects/ProjectDetailSection';
import { ProjectFacts } from '../components/projects/ProjectFacts';
import { ProjectGallery } from '../components/projects/ProjectGallery';
import { ProjectHero } from '../components/projects/ProjectHero';
import { ProjectSuggestions } from '../components/projects/ProjectSuggestions';
import { hasTechnologies, TechnologyList } from '../components/projects/TechnologyList';
import { GlassCard } from '../components/ui/GlassCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getProjectBySlug } from '../utils/projects';
import { NotFound } from './NotFound';
import styles from './ProjectDetails.module.css';

interface InfoItem {
  label: string;
  text: string;
  icon: LucideIcon;
}

/** Página individual, gerada dinamicamente a partir do slug na URL. */
export function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  useDocumentTitle(project?.name ?? 'Projeto não encontrado');

  if (!project) {
    return (
      <NotFound
        title="Projeto não encontrado"
        description="Este projeto não existe ou foi removido. Confira a lista completa no catálogo."
      />
    );
  }

  const paragraphs = project.description.split(/\n\s*\n/).filter(Boolean);

  const info: InfoItem[] = [
    project.problem && { label: 'Problema', text: project.problem, icon: Puzzle },
    project.goal && { label: 'Objetivo', text: project.goal, icon: Target },
    project.audience && { label: 'Público-alvo', text: project.audience, icon: Users },
  ].filter((item): item is InfoItem => Boolean(item));

  const featureGroups = [
    { title: 'Principais recursos', items: project.features ?? [] },
    { title: 'Diferenciais', items: project.differentiators ?? [] },
    { title: 'Características', items: project.characteristics ?? [] },
  ].filter((group) => group.items.length > 0);

  const gallery = project.gallery ?? [];

  return (
    <PageContainer size="wide" className={styles.page}>
      <ProjectHero project={project} />

      <div className={styles.layout}>
        <div className={styles.main}>
          <ProjectDetailSection id="apresentacao" title="Apresentação" icon={FileText}>
            <div className={styles.paragraphs}>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {info.length > 0 && (
              <ul className={styles.info} role="list">
                {info.map(({ label, text, icon: Icon }) => (
                  <GlassCard key={label} as="li" variant="raised" padding="md" className={styles.infoCard}>
                    <span className={styles.infoIcon} aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <h3 className={styles.infoLabel}>{label}</h3>
                    <p className={styles.infoText}>{text}</p>
                  </GlassCard>
                ))}
              </ul>
            )}
          </ProjectDetailSection>

          {gallery.length > 0 && (
            <ProjectDetailSection id="galeria" title="Galeria" icon={Images}>
              <ProjectGallery images={gallery} projectName={project.name} />
            </ProjectDetailSection>
          )}

          {featureGroups.length > 0 && (
            <ProjectDetailSection id="funcionalidades" title="Funcionalidades" icon={Sparkles}>
              <div className={styles.features}>
                {featureGroups.map((group) => (
                  <FeatureList key={group.title} title={group.title} items={group.items} />
                ))}
              </div>
            </ProjectDetailSection>
          )}

          {hasTechnologies(project.technologies) && (
            <ProjectDetailSection id="tecnologias" title="Tecnologias" icon={Cpu}>
              <TechnologyList technologies={project.technologies} />
            </ProjectDetailSection>
          )}
        </div>

        <div className={styles.aside}>
          <ProjectFacts project={project} />
        </div>
      </div>

      <ProjectSuggestions project={project} />
    </PageContainer>
  );
}
