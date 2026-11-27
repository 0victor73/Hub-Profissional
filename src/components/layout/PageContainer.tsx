import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './PageContainer.module.css';

interface PageContainerProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'header' | 'footer' | 'article';
  size?: 'narrow' | 'default' | 'wide';
}

/** Centraliza o conteúdo com largura máxima e margens laterais responsivas. */
export function PageContainer({ as: Element = 'div', size = 'default', className, children, ...rest }: PageContainerProps) {
  return (
    <Element className={cx(styles.container, styles[size], className)} {...rest}>
      {children}
    </Element>
  );
}
