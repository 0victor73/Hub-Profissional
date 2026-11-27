import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { GlassCard } from './GlassCard';
import styles from './EmptyState.module.css';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  /** Nível do título. Padrão: h2. */
  headingLevel?: 'h2' | 'h3';
}

export function EmptyState({ icon: Icon, title, description, action, headingLevel: Heading = 'h2' }: EmptyStateProps) {
  return (
    <GlassCard variant="inset" padding="lg" className={styles.empty}>
      <span className={styles.icon}>
        <Icon size={28} aria-hidden="true" />
      </span>
      <Heading className={styles.title}>{title}</Heading>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </GlassCard>
  );
}
