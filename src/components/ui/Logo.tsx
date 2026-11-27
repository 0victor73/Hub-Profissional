import { Link } from 'react-router-dom';
import { cx } from '../../utils/cx';
import styles from './Logo.module.css';

interface LogoProps {
  /** Exibe o nome ao lado do símbolo. */
  showText?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/** Identidade do Hub Profissional: símbolo em relevo + nome. Leva para a Home. */
export function Logo({ showText = true, size = 'md', className }: LogoProps) {
  return (
    <Link to="/" className={cx(styles.logo, styles[size], className)} aria-label="Hub Profissional — página inicial">
      <span className={styles.mark} aria-hidden="true">
        <span className={styles.core} />
      </span>
      {showText && (
        <span className={styles.text} aria-hidden="true">
          <span className={styles.name}>Hub</span>
          <span className={styles.suffix}>Profissional</span>
        </span>
      )}
    </Link>
  );
}
