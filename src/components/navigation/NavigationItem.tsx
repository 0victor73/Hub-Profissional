import { NavLink, type To } from 'react-router-dom';
import { cx } from '../../utils/cx';
import styles from './NavigationItem.module.css';

interface NavigationItemProps {
  to: To;
  label: string;
  /** lg: páginas principais · sm: itens da lista de projetos */
  size?: 'lg' | 'sm';
  /** Ativo apenas na rota exata. Padrão: true. */
  end?: boolean;
}

/** Link de texto do menu lateral; a página atual ganha cor de destaque e um traço à esquerda. */
export function NavigationItem({ to, label, size = 'sm', end = true }: NavigationItemProps) {
  return (
    <NavLink to={to} end={end} className={({ isActive }) => cx(styles.item, styles[size], isActive && styles.active)}>
      <span className={styles.label}>{label}</span>
    </NavLink>
  );
}
