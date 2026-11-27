import type { ProjectTechnologies } from '../../types/project';
import { cx } from '../../utils/cx';
import { flattenTechnologies, technologyGroups } from '../../utils/projects';
import styles from './TechnologyList.module.css';

interface ChipsProps {
  /** Lista simples de tecnologias. */
  items: string[];
  /** Mostra no máximo N itens e um contador "+X". */
  limit?: number;
  size?: 'sm' | 'md';
  className?: string;
  label?: string;
}

/** Tecnologias em formato de chips. */
export function TechnologyChips({ items, limit, size = 'md', className, label = 'Tecnologias' }: ChipsProps) {
  const visible = limit ? items.slice(0, limit) : items;
  const hidden = items.length - visible.length;

  if (items.length === 0) return null;

  return (
    <ul className={cx(styles.chips, styles[size], className)} aria-label={label}>
      {visible.map((item) => (
        <li key={item} className={styles.chip}>
          {item}
        </li>
      ))}
      {hidden > 0 && (
        <li className={cx(styles.chip, styles.more)}>
          +{hidden}
          <span className="visually-hidden"> {hidden === 1 ? 'tecnologia' : 'tecnologias'}</span>
        </li>
      )}
    </ul>
  );
}

interface TechnologyListProps {
  technologies: ProjectTechnologies;
  /** Nível dos títulos dos grupos. */
  headingLevel?: 'h3' | 'h4';
}

/** Tecnologias agrupadas (Linguagens, Frameworks, Bibliotecas, Ferramentas). Grupos vazios são ocultados. */
export function TechnologyList({ technologies, headingLevel: Heading = 'h3' }: TechnologyListProps) {
  const groups = technologyGroups.filter(({ key }) => (technologies[key]?.length ?? 0) > 0);
  if (groups.length === 0) return null;

  return (
    <div className={styles.groups}>
      {groups.map(({ key, label }) => (
        <div key={key} className={styles.group}>
          <Heading className={styles.groupTitle}>{label}</Heading>
          <TechnologyChips items={technologies[key] ?? []} label={label} />
        </div>
      ))}
    </div>
  );
}

export function hasTechnologies(technologies: ProjectTechnologies): boolean {
  return flattenTechnologies(technologies).length > 0;
}
