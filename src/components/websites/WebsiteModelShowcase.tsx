import type { WebsiteModel } from '../../data/websites';
import { cx } from '../../utils/cx';
import { CheckList } from '../projects/FeatureList';
import { Reveal } from '../ui/Reveal';
import { BrowserFrame } from './BrowserFrame';
import { WebsitePreview } from './WebsitePreview';
import styles from './WebsiteModelShowcase.module.css';

interface WebsiteModelShowcaseProps {
  model: WebsiteModel;
  index: number;
}

/** Um estilo de site: prévia grande de um lado e, do outro, descrição e para quem é indicado. */
export function WebsiteModelShowcase({ model, index }: WebsiteModelShowcaseProps) {
  const number = String(index + 1).padStart(2, '0');
  const headingId = `modelo-${model.id}`;

  return (
    <article className={cx(styles.row, index % 2 === 1 && styles.reversed)} aria-labelledby={headingId}>
      <Reveal className={styles.preview}>
        <BrowserFrame label={`Prévia de um site no estilo ${model.name}`}>
          <WebsitePreview model={model} />
        </BrowserFrame>
      </Reveal>

      <Reveal className={styles.text} delay={0.1}>
        <p className={styles.number} aria-hidden="true">
          {number}
        </p>
        <h3 id={headingId} className={styles.name}>
          {model.name}
        </h3>
        <p className={styles.description}>{model.description}</p>
        <p className={styles.idealTitle}>Indicado para</p>
        <CheckList items={model.idealFor} />
      </Reveal>
    </article>
  );
}
