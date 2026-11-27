import { useDeferredValue, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, SearchX } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { ProjectFilter } from '../components/projects/ProjectFilter';
import { ProjectGrid } from '../components/projects/ProjectGrid';
import { ProjectSearch } from '../components/projects/ProjectSearch';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { FloatingElement } from '../components/ui/FloatingElement';
import { GlassCard } from '../components/ui/GlassCard';
import { SectionTitle } from '../components/ui/SectionTitle';
import type { CategoryId } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { allProjects, filterProjects, isCategoryId } from '../utils/projects';
import styles from './Projects.module.css';

/** Catálogo completo com busca e filtros. O estado fica na URL (?busca=&categoria=). */
export function Projects() {
  useDocumentTitle('Explorar projetos');
  const [params, setParams] = useSearchParams();

  const query = params.get('busca') ?? '';
  const categoryParam = params.get('categoria');
  const category = isCategoryId(categoryParam) ? categoryParam : null;
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(() => filterProjects(deferredQuery, category), [deferredQuery, category]);
  const hasFilters = query.trim() !== '' || category !== null;

  const updateParams = (changes: { busca?: string; categoria?: CategoryId | null }) => {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (changes.busca !== undefined) {
          if (changes.busca) next.set('busca', changes.busca);
          else next.delete('busca');
        }
        if (changes.categoria !== undefined) {
          if (changes.categoria) next.set('categoria', changes.categoria);
          else next.delete('categoria');
        }
        return next;
      },
      { replace: true },
    );
  };

  const clearAll = () => setParams(new URLSearchParams(), { replace: true });

  const resultLabel =
    results.length === allProjects.length && !hasFilters
      ? `${results.length} ${results.length === 1 ? 'projeto cadastrado' : 'projetos cadastrados'}`
      : `${results.length} ${results.length === 1 ? 'projeto encontrado' : 'projetos encontrados'}`;

  return (
    <PageContainer size="wide" className={styles.page}>
      <div className={styles.header}>
        <FloatingElement shape="orb" size={80} style={{ top: '-10px', right: '6%' }} duration={8} hideOnMobile />
        <FloatingElement shape="ring" size={70} style={{ top: '40%', right: '22%' }} delay={1} rotate={20} hideOnMobile />
        <SectionTitle
          as="h1"
          eyebrow="Catálogo"
          title="Explorar projetos"
          description="Todos os aplicativos e projetos do Hub em um só lugar. Pesquise por nome ou tecnologia e filtre por categoria."
        />
      </div>

      <GlassCard variant="glass" padding="md" className={styles.toolbar}>
        <ProjectSearch value={query} onChange={(value) => updateParams({ busca: value })} />
        <ProjectFilter value={category} onChange={(value) => updateParams({ categoria: value })} />
      </GlassCard>

      <p className={styles.count} role="status" aria-live="polite">
        {resultLabel}
      </p>

      {results.length > 0 ? (
        <ProjectGrid projects={results} headingLevel="h2" />
      ) : (
        <EmptyState
          icon={SearchX}
          title="Nenhum projeto encontrado"
          description={
            query
              ? `Não encontramos projetos para “${query}”${category ? ' nesta categoria' : ''}. Tente outro termo ou remova os filtros.`
              : 'Não há projetos nesta categoria no momento.'
          }
          action={
            <Button variant="primary" icon={RotateCcw} onClick={clearAll}>
              Limpar busca e filtros
            </Button>
          }
        />
      )}
    </PageContainer>
  );
}
