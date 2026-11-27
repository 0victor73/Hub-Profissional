import { FlaskConical } from 'lucide-react';
import { projectStatuses } from '../../data/projects';
import type { ProjectStatus } from '../../types/project';
import { Badge, type BadgeTone } from '../ui/Badge';
import styles from './ProjectStatusBadge.module.css';

const statusTone: Record<ProjectStatus, BadgeTone> = {
  concluido: 'success',
  'em-desenvolvimento': 'progress',
  'em-pausa': 'paused',
  planejado: 'planned',
};

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  size?: 'sm' | 'md';
}

export function ProjectStatusBadge({ status, size = 'md' }: ProjectStatusBadgeProps) {
  return (
    <Badge tone={statusTone[status]} size={size} dot>
      {projectStatuses[status]}
    </Badge>
  );
}

/** Ponto colorido do status (usado na sidebar). O texto fica disponível para leitores de tela. */
export function ProjectStatusDot({ status }: { status: ProjectStatus }) {
  return (
    <span className={styles.dot} data-tone={statusTone[status]} title={projectStatuses[status]}>
      <span className="visually-hidden">{projectStatuses[status]}</span>
    </span>
  );
}

/** Selo que identifica um cadastro de exemplo (placeholder). */
export function PlaceholderBadge({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <Badge tone="provisional" size={size} icon={FlaskConical} title="Cadastro de exemplo — edite em src/data/projects.ts">
      Exemplo
    </Badge>
  );
}
