import type { CSSProperties } from 'react';
import { cx } from '../../utils/cx';
import styles from './FloatingElement.module.css';

export type FloatingShape = 'orb' | 'ring' | 'pill' | 'cube' | 'disc' | 'spark';

interface FloatingElementProps {
  shape: FloatingShape;
  /** Tamanho base em px. */
  size?: number;
  /** Posicionamento (top/left/right/bottom) via style. */
  style?: CSSProperties;
  /** Atraso da animação em segundos. */
  delay?: number;
  /** Duração do ciclo de flutuação em segundos. */
  duration?: number;
  /** Distância vertical da flutuação em px. */
  distance?: number;
  rotate?: number;
  /** Oculta em telas pequenas. */
  hideOnMobile?: boolean;
  className?: string;
}

/** Elemento decorativo tridimensional (puramente visual, oculto de leitores de tela). */
export function FloatingElement({
  shape,
  size = 80,
  style,
  delay = 0,
  duration = 7,
  distance = 14,
  rotate = 0,
  hideOnMobile = false,
  className,
}: FloatingElementProps) {
  const vars = {
    '--size': `${size}px`,
    '--float-delay': `${delay}s`,
    '--float-duration': `${duration}s`,
    '--float-distance': `${distance}px`,
    '--float-rotate': `${rotate}deg`,
    ...style,
  } as CSSProperties;

  return (
    <span
      aria-hidden="true"
      className={cx(styles.floating, styles[shape], hideOnMobile && styles.hideOnMobile, className)}
      style={vars}
    />
  );
}
