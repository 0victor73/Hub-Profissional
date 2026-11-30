import { HashRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppLayout } from './components/layout/AppLayout';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ProjectDetails } from './pages/ProjectDetails';
import { Projects } from './pages/Projects';
import { SiteMapPage } from './pages/SiteMapPage';
import { Websites } from './pages/Websites';

/**
 * Rotas do site. HashRouter mantém todas as rotas após o "#"
 * (ex.: /#/projetos/meu-app), o que evita erros 404 no GitHub Pages.
 */
export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="projetos" element={<Projects />} />
            <Route path="projetos/:slug" element={<ProjectDetails />} />
            <Route path="sites" element={<Websites />} />
            <Route path="mapa" element={<SiteMapPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </MotionConfig>
  );
}
