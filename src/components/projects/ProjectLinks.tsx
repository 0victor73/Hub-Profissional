import { BookOpen, ExternalLink } from 'lucide-react';
import type { ReactNode } from 'react';
import { GithubIcon } from '../../assets/icons/BrandIcons';
import type { HubProject } from '../../utils/projects';
import { cx } from '../../utils/cx';
import styles from './ProjectLinks.module.css';

interface LinkItem {
  label: string;
  href: string;
  icon: ReactNode;
  primary?: boolean;
}

/** Retorna apenas os links cadastrados. */
export function getProjectLinks(project: HubProject): LinkItem[] {
  const links: LinkItem[] = [];
  if (project.demoUrl) {
    links.push({ label: 'Acessar aplicação', href: project.demoUrl, icon: <ExternalLink size={18} aria-hidden="true" />, primary: true });
  }
  if (project.githubUrl) {
    links.push({ label: 'Repositório no GitHub', href: project.githubUrl, icon: <GithubIcon /> });
  }
  if (project.documentationUrl) {
    links.push({ label: 'Documentação', href: project.documentationUrl, icon: <BookOpen size={18} aria-hidden="true" /> });
  }
  return links;
}

interface ProjectLinksProps {
  project: HubProject;
  /** inline: botões lado a lado · stacked: lista vertical */
  layout?: 'inline' | 'stacked';
}

/** Links externos do projeto. Não renderiza nada se nenhum link estiver cadastrado. */
export function ProjectLinks({ project, layout = 'inline' }: ProjectLinksProps) {
  const links = getProjectLinks(project);
  if (links.length === 0) return null;

  return (
    <ul className={cx(styles.links, styles[layout])} role="list">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cx(styles.link, link.primary && styles.primary)}
          >
            <span className={styles.icon}>{link.icon}</span>
            <span className={styles.label}>{link.label}</span>
            <span className="visually-hidden"> (abre em nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
