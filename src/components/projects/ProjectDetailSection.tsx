import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import styles from './ProjectDetailSection.module.css';

interface ProjectDetailSectionProps {
  id: string;
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}

/** Seção da página de projeto, com título e ícone em relevo. */
export function ProjectDetailSection({ id, title, icon: Icon, children }: ProjectDetailSectionProps) {
  const headingId = `${id}-titulo`;
  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.title}>
        <span className={styles.icon} aria-hidden="true">
          <Icon size={18} />
        </span>
        {title}
      </h2>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
