import { useEffect, useRef, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { SIDEBAR_ID, useSidebar } from '../../hooks/useSidebar';
import { getProjectPath, getProjectsByCategory } from '../../utils/projects';
import { cx } from '../../utils/cx';
import { NavigationItem } from '../navigation/NavigationItem';
import styles from './Sidebar.module.css';

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';

/**
 * Menu lateral minimalista. Fica oculto e só aparece, pela direita, quando o
 * botão de menu do header é clicado. A lista de projetos vem de src/data/projects.ts.
 */
export function Sidebar() {
  const { isOpen, close } = useSidebar();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const groups = getProjectsByCategory();

  // Move o foco para dentro do menu quando ele abre.
  useEffect(() => {
    if (isOpen) closeRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  // Mantém o foco dentro do menu enquanto ele está aberto.
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !panelRef.current) return;
    const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <aside
      ref={panelRef}
      id={SIDEBAR_ID}
      className={cx(styles.sidebar, isOpen && styles.open)}
      aria-label="Menu"
      role="dialog"
      aria-modal={isOpen || undefined}
      onKeyDown={onKeyDown}
    >
      <div className={styles.top}>
        <span className={styles.title}>Menu</span>
        <button ref={closeRef} type="button" className={styles.close} onClick={close}>
          <X size={20} aria-hidden="true" />
          <span className="visually-hidden">Fechar menu</span>
        </button>
      </div>

      <div className={styles.scroll}>
        <nav aria-label="Páginas">
          <ul className={styles.list} role="list">
            <li>
              <NavigationItem to="/" label="Início" size="lg" />
            </li>
            <li>
              <NavigationItem to="/projetos" label="Projetos" size="lg" />
            </li>
            <li>
              <NavigationItem to="/sites" label="Web sites" size="lg" />
            </li>
            <li>
              <NavigationItem to="/mapa" label="Mapa do site" size="lg" />
            </li>
          </ul>
        </nav>

        <nav aria-label="Projetos por categoria" className={styles.projects}>
          {groups.map((group) => (
            <section key={group.id} className={styles.group} aria-labelledby={`sidebar-cat-${group.id}`}>
              <h3 id={`sidebar-cat-${group.id}`} className={styles.groupTitle}>
                {group.label}
              </h3>
              <ul className={styles.list} role="list">
                {group.projects.map((project) => (
                  <li key={project.id}>
                    <NavigationItem to={getProjectPath(project)} label={project.name} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </div>
    </aside>
  );
}
