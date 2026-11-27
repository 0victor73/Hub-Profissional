import { categories } from '../../data/projects';
import { flattenTechnologies, getStatusLabel, type HubProject } from '../../utils/projects';
import { GlassCard } from '../ui/GlassCard';
import { getProjectLinks, ProjectLinks } from './ProjectLinks';
import styles from './ProjectFacts.module.css';

interface ProjectFactsProps {
  project: HubProject;
}

/** Ficha lateral com os dados principais e os links do projeto. */
export function ProjectFacts({ project }: ProjectFactsProps) {
  const technologyCount = flattenTechnologies(project.technologies).length;

  // Só entram na ficha os dados cadastrados.
  const facts = [
    { label: 'Categoria', value: categories[project.category].label },
    { label: 'Status', value: getStatusLabel(project) },
    { label: 'Ano', value: project.year ? String(project.year) : undefined },
    { label: 'Tecnologias', value: technologyCount > 0 ? String(technologyCount) : undefined },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));

  return (
    <GlassCard as="aside" variant="glass" padding="md" className={styles.facts} aria-labelledby="ficha-titulo">
      <h2 id="ficha-titulo" className={styles.title}>
        Ficha do projeto
      </h2>
      <dl className={styles.list}>
        {facts.map((fact) => (
          <div key={fact.label} className={styles.row}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      {getProjectLinks(project).length > 0 && (
        <section id="links" aria-labelledby="links-titulo" className={styles.links}>
          <h3 id="links-titulo" className={styles.subtitle}>
            Links
          </h3>
          <ProjectLinks project={project} layout="stacked" />
        </section>
      )}
    </GlassCard>
  );
}
