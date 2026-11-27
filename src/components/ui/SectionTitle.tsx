import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './SectionTitle.module.css';

interface SectionTitleProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Nível do título. Padrão: h2. */
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  align?: 'start' | 'center';
  /** Conteúdo à direita (ex.: botão "ver todos"). */
  actions?: ReactNode;
  className?: string;
}

export function SectionTitle({ eyebrow, title, description, as: Heading = 'h2', id, align = 'start', actions, className }: SectionTitleProps) {
  return (
    <div className={cx(styles.wrapper, styles[align], className)}>
      <div className={styles.text}>
        {eyebrow && (
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <Heading id={id} className={cx(styles.title, Heading === 'h1' && styles.titleLarge)}>
          {title}
        </Heading>
        {description && <div className={styles.description}>{description}</div>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
