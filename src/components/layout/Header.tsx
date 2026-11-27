import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu } from 'lucide-react';
import { SIDEBAR_ID, useSidebar } from '../../hooks/useSidebar';
import { useScrolledPast } from '../../hooks/useScrolledPast';
import { cx } from '../../utils/cx';
import type { SectionState } from '../../utils/scroll';
import { profile } from '../../data/profile';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import styles from './Header.module.css';

interface QuickLink {
  label: string;
  to: string;
  state?: SectionState;
  match: (path: string) => boolean;
}

/** Acesso rápido às principais seções. */
const quickLinks: QuickLink[] = [
  { label: 'Início', to: '/', match: (path) => path === '/' },
  { label: 'Projetos', to: '/projetos', match: (path) => path.startsWith('/projetos') },
  { label: 'Sobre', to: '/', state: { section: 'sobre' }, match: () => false },
];

/** Barra superior: logo, seu nome, atalhos e o botão que abre o menu lateral. */
export function Header() {
  const { isOpen, open } = useSidebar();
  const { pathname } = useLocation();
  const scrolled = useScrolledPast(12);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  return (
    <header className={cx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <Logo size="sm" />

        <div className={styles.center}>
          <p className={styles.name}>{profile.name}</p>
        </div>

        <div className={styles.end}>
          <nav aria-label="Acesso rápido" className={styles.quick}>
            <ul className={styles.quickList}>
              {quickLinks.map((link) => {
                const active = link.match(pathname);
                return (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      state={link.state}
                      className={cx(styles.quickLink, active && styles.quickActive)}
                      aria-current={active ? 'page' : undefined}
                    >
                      {active && <span className={styles.quickIndicator} aria-hidden="true" />}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Button
            variant="secondary"
            iconOnly
            icon={Menu}
            onClick={open}
            aria-expanded={isOpen}
            aria-controls={SIDEBAR_ID}
          >
            Abrir menu
          </Button>
        </div>
      </div>

      <motion.div className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
