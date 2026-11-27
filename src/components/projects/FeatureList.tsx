import { Check } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import styles from './FeatureList.module.css';

/** Lista com marcadores de verificação. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          <span className={styles.check} aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface FeatureListProps {
  title: string;
  items: string[];
}

/** Lista de recursos/diferenciais em um card. Não renderiza nada se vazia. */
export function FeatureList({ title, items }: FeatureListProps) {
  if (items.length === 0) return null;

  return (
    <GlassCard variant="raised" padding="md" className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <CheckList items={items} />
    </GlassCard>
  );
}
