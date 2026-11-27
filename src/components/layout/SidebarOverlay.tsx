import { AnimatePresence, motion } from 'motion/react';
import { useSidebar } from '../../hooks/useSidebar';
import styles from './SidebarOverlay.module.css';

/** Camada escurecida atrás da sidebar aberta. Clicar nela fecha o menu. */
export function SidebarOverlay() {
  const { isOpen, close } = useSidebar();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          onClick={close}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}
