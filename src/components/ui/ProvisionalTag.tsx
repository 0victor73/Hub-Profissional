import { PencilLine } from 'lucide-react';
import { Badge } from './Badge';

interface ProvisionalTagProps {
  /** Arquivo onde o conteúdo pode ser editado (exibido como dica). */
  source?: string;
  label?: string;
  className?: string;
}

/** Selo que identifica claramente um conteúdo provisório. */
export function ProvisionalTag({ source = 'src/data/profile.ts', label = 'Texto provisório', className }: ProvisionalTagProps) {
  return (
    <Badge tone="provisional" size="sm" icon={PencilLine} title={`Conteúdo provisório — edite em ${source}`} className={className}>
      {label}
    </Badge>
  );
}
