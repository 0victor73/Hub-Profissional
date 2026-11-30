import type { WebsiteModel } from '../../data/websites';
import { cx } from '../../utils/cx';
import styles from './WebsitePreview.module.css';

interface WebsitePreviewProps {
  model: WebsiteModel;
}

/**
 * Mini site de exemplo, desenhado só com HTML/CSS. Todas as medidas são
 * relativas à largura do quadro, então a prévia se ajusta a qualquer tamanho.
 */
export function WebsitePreview({ model }: WebsitePreviewProps) {
  const { role, headline, cta } = model.preview;

  return (
    <div className={cx(styles.site, styles[model.id])}>
      <div className={styles.nav}>
        <span className={styles.brand}>Seu Nome</span>
        <span className={styles.links}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.navCta} />
      </div>

      <div className={styles.hero}>
        <div className={styles.heroText}>
          <span className={styles.kicker}>{role}</span>
          <span className={styles.title}>{headline}</span>
          <span className={styles.lines}>
            <i />
            <i />
          </span>
          <span className={styles.button}>{cta}</span>
        </div>
        <div className={styles.art}>
          <i />
          <i />
        </div>
      </div>

      <div className={styles.cards}>
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
