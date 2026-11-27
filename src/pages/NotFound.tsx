import { House } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { Button } from '../components/ui/Button';
import { FloatingElement } from '../components/ui/FloatingElement';
import { GlassCard } from '../components/ui/GlassCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import styles from './NotFound.module.css';

interface NotFoundProps {
  title?: string;
  description?: string;
}

export function NotFound({
  title = 'Página não encontrada',
  description = 'O endereço acessado não existe. Volte para o início ou explore os projetos do Hub.',
}: NotFoundProps) {
  useDocumentTitle(title);

  return (
    <PageContainer size="narrow" className={styles.page}>
      <div className={styles.stage}>
        <FloatingElement shape="orb" size={110} style={{ top: '-30px', left: '4%' }} duration={8} />
        <FloatingElement shape="ring" size={120} style={{ bottom: '-40px', right: '2%' }} delay={1} rotate={-20} />
        <FloatingElement shape="spark" size={26} style={{ top: '12%', right: '18%' }} duration={3.5} hideOnMobile />

        <GlassCard variant="glass" padding="lg" className={styles.card}>
          <p className={styles.code} aria-hidden="true">
            404
          </p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
          <div className={styles.actions}>
            <Button to="/" variant="primary" icon={House}>
              Ir para o início
            </Button>
          </div>
        </GlassCard>
      </div>
    </PageContainer>
  );
}
