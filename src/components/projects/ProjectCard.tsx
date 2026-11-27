import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '../../data/projects';
import { flattenTechnologies, getProjectPath, type HubProject } from '../../utils/projects';
import { Badge } from '../ui/Badge';
import { GlassCard } from '../ui/GlassCard';
import { ProjectImage } from './ProjectImage';
import { PlaceholderBadge, ProjectStatusBadge } from './ProjectStatusBadge';
import { TechnologyChips } from './TechnologyList';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: HubProject;
  headingLevel?: 'h2' | 'h3';
}

export function ProjectCard({ project, headingLevel: Heading = 'h3' }: ProjectCardProps) {
  const category = categories[project.category];
  const technologies = flattenTechnologies(project.technologies);
  const titleId = `card-title-${project.id}`;

  return (
    <GlassCard as="article" variant="raised" padding="none" interactive className={styles.card} aria-labelledby={titleId}>
      <div className={styles.media}>
        <div className={styles.frame}>
          <ProjectImage
            src={project.thumbnail ?? project.coverImage}
            alt={`Imagem do projeto ${project.name}`}
            className={styles.image}
          />
        </div>
        <span className={styles.arrow} aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
        <div className={styles.mediaBadges}>
          <Badge tone="outline" size="sm" icon={category.icon} className={styles.categoryBadge}>
            {category.label}
          </Badge>
          {project.placeholder && <PlaceholderBadge size="sm" />}
        </div>
      </div>

      <div className={styles.body}>
        {(project.status || project.year) && (
          <div className={styles.meta}>
            {project.status && <ProjectStatusBadge status={project.status} size="sm" />}
            {project.year && <span className={styles.year}>{project.year}</span>}
          </div>
        )}

        <Heading id={titleId} className={styles.title}>
          {/* O link cobre o card inteiro: um único alvo de clique, sem botões extras */}
          <Link to={getProjectPath(project)} className={styles.link}>
            {project.name}
          </Link>
        </Heading>
        <p className={styles.description}>{project.shortDescription}</p>

        <TechnologyChips items={technologies} limit={4} size="sm" className={styles.tech} />
      </div>
    </GlassCard>
  );
}
