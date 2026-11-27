import { getSuggestedProjects, type HubProject } from '../../utils/projects';
import { SectionTitle } from '../ui/SectionTitle';
import { ProjectGrid } from './ProjectGrid';
import styles from './ProjectSuggestions.module.css';

interface ProjectSuggestionsProps {
  project: HubProject;
}

/** "Continue explorando": sugere outros projetos ao final da página, em vez de botões de navegação. */
export function ProjectSuggestions({ project }: ProjectSuggestionsProps) {
  const suggestions = getSuggestedProjects(project.slug);
  if (suggestions.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="sugestoes-titulo">
      <SectionTitle id="sugestoes-titulo" eyebrow="Próximo passo" title="Continue explorando" />
      <ProjectGrid projects={suggestions} revealOnScroll />
    </section>
  );
}
