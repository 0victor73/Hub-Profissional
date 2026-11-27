import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { BackToTop } from '../ui/BackToTop';
import { Footer } from './Footer';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { SidebarOverlay } from './SidebarOverlay';
import { SidebarProvider } from './SidebarProvider';
import styles from './AppLayout.module.css';

/** Volta ao topo sempre que a página (rota) muda. */
function useScrollTopOnRouteChange(pathname: string) {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
}

/** Estrutura comum a todas as páginas: header, sidebar, conteúdo e rodapé. */
export function AppLayout() {
  const location = useLocation();
  useScrollTopOnRouteChange(location.pathname);

  return (
    <SidebarProvider>
      <a href="#conteudo" className="skip-link" onClick={(event) => {
        event.preventDefault();
        document.getElementById('conteudo')?.focus();
      }}>
        Pular para o conteúdo
      </a>
      <Sidebar />
      <SidebarOverlay />

      <div className={styles.shell}>
        <Header />
        <main id="conteudo" tabIndex={-1} className={styles.main}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
        <Footer />
      </div>

      <BackToTop />
    </SidebarProvider>
  );
}
