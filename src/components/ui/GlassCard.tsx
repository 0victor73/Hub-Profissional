import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './GlassCard.module.css';

type CardElement = 'div' | 'article' | 'section' | 'aside' | 'li' | 'figure';

export interface GlassCardProps extends HTMLAttributes<HTMLElement> {
  as?: CardElement;
  /** glass: vidro translúcido · raised: superfície em relevo · inset: superfície afundada */
  variant?: 'glass' | 'raised' | 'inset';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Aplica elevação e brilho no hover. */
  interactive?: boolean;
}

export function GlassCard({
  as: Element = 'div',
  variant = 'glass',
  padding = 'md',
  interactive = false,
  className,
  children,
  ...rest
}: GlassCardProps) {
  return (
    <Element
      className={cx(styles.card, styles[variant], styles[`pad-${padding}`], interactive && styles.interactive, className)}
      {...rest}
    >
      {children}
    </Element>
  );
}
