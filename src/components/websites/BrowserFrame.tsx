import type { ReactNode } from 'react';
import { Lock } from 'lucide-react';
import { cx } from '../../utils/cx';
import styles from './BrowserFrame.module.css';

interface BrowserFrameProps {
  url?: string;
  /** Descrição acessível da prévia (o conteúdo interno é decorativo). */
  label: string;
  className?: string;
  children: ReactNode;
}

/** Janela de navegador estilizada que envolve uma prévia de site. */
export function BrowserFrame({ url = 'seunome.com.br', label, className, children }: BrowserFrameProps) {
  return (
    <div className={cx(styles.frame, className)} role="img" aria-label={label}>
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dots}>
          <span />
          <span />
          <span />
        </span>
        <span className={styles.url}>
          <Lock size={10} />
          {url}
        </span>
      </div>
      <div className={styles.screen} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
