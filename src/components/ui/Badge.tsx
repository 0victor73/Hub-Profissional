import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cx } from '../../utils/cx';
import styles from './Badge.module.css';

export type BadgeTone = 'neutral' | 'accent' | 'outline' | 'success' | 'progress' | 'paused' | 'planned' | 'provisional';

interface BadgeProps {
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  icon?: LucideIcon;
  /** Exibe um ponto luminoso antes do texto (útil para status). */
  dot?: boolean;
  title?: string;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = 'neutral', size = 'md', icon: Icon, dot, title, className, children }: BadgeProps) {
  return (
    <span className={cx(styles.badge, styles[tone], styles[size], className)} title={title}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {Icon && <Icon size={size === 'sm' ? 12 : 14} aria-hidden="true" />}
      {children}
    </span>
  );
}
