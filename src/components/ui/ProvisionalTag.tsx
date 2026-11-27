import { PencilLine } from 'lucide-react';
import { Badge } from './Badge';

interface ProvisionalTagProps {
  label?: string;
  className?: string;
}

/**
 * Lembrete de texto provisório, para o dono do site.
 * Aparece só ao rodar localmente (`npm run dev`); nunca no site publicado.
 */
export function ProvisionalTag({ label = 'Texto provisório', className }: ProvisionalTagProps) {
  if (!import.meta.env.DEV) return null;

  return (
    <Badge tone="provisional" size="sm" icon={PencilLine} title="Visível só no modo de desenvolvimento" className={className}>
      {label}
    </Badge>
  );
}
