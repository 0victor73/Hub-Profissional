import { FlaskConical } from 'lucide-react';
import { projectStatuses } from '../../data/projects';
import type { ProjectStatus } from '../../types/project';
import { Badge, type BadgeTone } from '../ui/Badge';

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

/** Selo que identifica um cadastro de exemplo (placeholder). */
export function PlaceholderBadge({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <Badge tone="provisional" size={size} icon={FlaskConical} title="Projeto de exemplo">
      Exemplo
    </Badge>
  );
}
