import { PageContainer } from '../components/layout/PageContainer';
import { SiteMap } from '../components/sitemap/SiteMap';
import { SectionTitle } from '../components/ui/SectionTitle';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import styles from './SiteMapPage.module.css';

/** Mapa do site: todas as páginas organizadas em anéis ao redor da página inicial. */
export function SiteMapPage() {
  useDocumentTitle('Mapa do site');

  return (
    <PageContainer size="wide" className={styles.page}>
      <SectionTitle
        as="h1"
        eyebrow="Navegação"
        title="Mapa do site"
        description="A página inicial é a origem. Cada anel ao redor guarda um nível do site — seções, categorias e projetos. Escolha um ponto para viajar até ele."
      />
      <SiteMap />
    </PageContainer>
  );
}
