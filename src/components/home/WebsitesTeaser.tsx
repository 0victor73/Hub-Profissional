import { ArrowRight } from 'lucide-react';
import { websiteModels } from '../../data/websites';
import { PageContainer } from '../layout/PageContainer';
import { BrowserFrame } from '../websites/BrowserFrame';
import { WebsitePreview } from '../websites/WebsitePreview';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';
import { Reveal } from '../ui/Reveal';
import styles from './WebsitesTeaser.module.css';

/** Sugestão no fim da Home: leva para a página de web sites. */
export function WebsitesTeaser() {
  const model = websiteModels.find((item) => item.id === 'criativo') ?? websiteModels[0];

  return (
    <section className={styles.section} aria-labelledby="teaser-sites-titulo">
      <PageContainer size="wide">
        <Reveal>
          <GlassCard variant="glass" padding="lg" className={styles.card}>
            <div className={styles.text}>
              <p className={styles.eyebrow}>Web sites</p>
              <h2 id="teaser-sites-titulo" className={styles.title}>
                Quer um site para se apresentar assim?
              </h2>
              <p className={styles.description}>
                Veja 5 estilos de site, para quem cada um é indicado e como ter o seu.
              </p>
              <Button to="/sites" variant="primary" icon={ArrowRight} iconPosition="end">
                Conhecer os modelos
              </Button>
            </div>
            <div className={styles.preview} aria-hidden="true">
              <BrowserFrame label={`Prévia do estilo ${model.name}`}>
                <WebsitePreview model={model} />
              </BrowserFrame>
            </div>
          </GlassCard>
        </Reveal>
      </PageContainer>
    </section>
  );
}
