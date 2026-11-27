import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useScrolledPast } from '../../hooks/useScrolledPast';
import { scrollToTop } from '../../utils/scroll';
import styles from './BackToTop.module.css';

/** Botão flutuante que aparece após rolar a página. */
export function BackToTop() {
  const visible = useScrolledPast(640);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className={styles.button}
          onClick={() => {
            scrollToTop();
            document.getElementById('conteudo')?.focus({ preventScroll: true });
          }}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25 }}
        >
          <ArrowUp size={20} aria-hidden="true" />
          <span className="visually-hidden">Voltar ao topo</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
