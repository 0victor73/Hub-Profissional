import { ArrowLeft, CalendarDays, ExternalLink } from 'lucide-react';
import { categories } from '../../data/projects';
import type { HubProject } from '../../utils/projects';
import { resolveAsset } from '../../utils/assets';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { FloatingElement } from '../ui/FloatingElement';
import { ProjectImage } from './ProjectImage';
import { PlaceholderBadge, ProjectStatusBadge } from './ProjectStatusBadge';
import styles from './ProjectHero.module.css';

interface ProjectHeroProps {
  project: HubProject;
}

/** Identificação do projeto: nome, categoria, logo, resumo, status e imagem principal. */
export function ProjectHero({ project }: ProjectHeroProps) {
  const category = categories[project.category];
  const CategoryIcon = category.icon;
  const logo = resolveAsset(project.logo);

  return (
    <section className={styles.hero} aria-labelledby="project-title">
      <div className={styles.text}>
        <Button to="/projetos" variant="ghost" size="sm" icon={ArrowLeft} className={styles.back}>
          Voltar aos projetos
        </Button>

        <div className={styles.identity}>
          <span className={styles.logo} aria-hidden={logo ? undefined : true}>
            {logo ? <img src={logo} alt={`Logo de ${project.name}`} /> : <CategoryIcon size={26} />}
          </span>
          <div className={styles.badges}>
            <Badge tone="outline" icon={CategoryIcon}>
              {category.label}
            </Badge>
            {project.status && <ProjectStatusBadge status={project.status} />}
            {project.year && (
              <Badge tone="neutral" icon={CalendarDays}>
                {project.year}
              </Badge>
            )}
            {project.placeholder && <PlaceholderBadge />}
          </div>
        </div>

        <h1 id="project-title" className={styles.title}>
          {project.name}
        </h1>
        <p className={styles.summary}>{project.shortDescription}</p>

        {project.demoUrl && (
          <div className={styles.actions}>
            <Button href={project.demoUrl} variant="primary" size="lg" icon={ExternalLink} iconPosition="end">
              Acessar aplicação
            </Button>
          </div>
        )}
      </div>

      <div className={styles.visual}>
        <FloatingElement shape="orb" size={90} style={{ top: '-28px', right: '8%' }} duration={8} />
        <FloatingElement shape="ring" size={110} style={{ bottom: '-34px', left: '-30px' }} delay={1.2} rotate={-12} hideOnMobile />
        <FloatingElement shape="spark" size={26} style={{ top: '18%', left: '-14px' }} delay={0.6} duration={4} hideOnMobile />
        <div className={styles.device}>
          <div className={styles.deviceBar} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className={styles.screen}>
            <ProjectImage
              src={project.coverImage ?? project.thumbnail}
              alt={`Imagem principal do projeto ${project.name}`}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
