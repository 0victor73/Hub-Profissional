import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { categories, type CategoryId } from '../../data/projects';
import { allProjects, getCategoriesInUse } from '../../utils/projects';
import { cx } from '../../utils/cx';
import styles from './ProjectFilter.module.css';

interface ProjectFilterProps {
  value: CategoryId | null;
  onChange: (value: CategoryId | null) => void;
}

/** Filtros por categoria, gerados a partir das categorias em uso nos dados. */
export function ProjectFilter({ value, onChange }: ProjectFilterProps) {
  const options = [
    { id: null, label: 'Todos', count: allProjects.length, icon: Sparkles },
    ...getCategoriesInUse().map((category) => ({ ...category, icon: categories[category.id].icon })),
  ];

  return (
    <div className={styles.filter} role="group" aria-label="Filtrar por categoria">
      {options.map((option) => {
        const Icon = option.icon;
        const selected = value === option.id;
        return (
          <button
            key={option.id ?? 'todos'}
            type="button"
            className={cx(styles.option, selected && styles.selected)}
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
          >
            {selected && (
              <motion.span
                layoutId="filter-indicator"
                className={styles.indicator}
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                aria-hidden="true"
              />
            )}
            <Icon size={16} aria-hidden="true" />
            <span>{option.label}</span>
            <span className={styles.count}>{option.count}</span>
          </button>
        );
      })}
    </div>
  );
}
