import { categories } from '../data/projects';
import { getProjectPath, getProjectsByCategory } from './projects';
import type { SectionState } from './scroll';

/* Monta o mapa do site em anéis concêntricos a partir dos dados:
   centro = Início · anel 1 = páginas e seções · anel 2 = categorias · anel 3 = projetos.
   Um projeto novo entra no mapa automaticamente. */

export type MapNodeKind = 'home' | 'page' | 'section' | 'category' | 'project';

export interface MapNode {
  id: string;
  label: string;
  kind: MapNodeKind;
  kindLabel: string;
  description: string;
  /** Rota de destino (HashRouter). */
  to: string;
  state?: SectionState;
  parentId?: string;
  level: 0 | 1 | 2 | 3;
  /** Ângulo em graus (0 = direita, 90 = baixo). */
  angle: number;
  x: number;
  y: number;
}

export interface MapEdge {
  id: string;
  from: string;
  to: string;
  level: number;
  d: string;
}

/** Raio de cada anel, em unidades do SVG. */
export const RINGS = [0, 170, 305, 445] as const;

function polar(radius: number, angle: number): [number, number] {
  const rad = (angle * Math.PI) / 180;
  return [round(radius * Math.cos(rad)), round(radius * Math.sin(rad))];
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Diferença angular normalizada para (-180, 180]. */
function angleDelta(from: number, to: number): number {
  let delta = (to - from) % 360;
  if (delta > 180) delta -= 360;
  if (delta <= -180) delta += 360;
  return delta;
}

/**
 * Rota "de circuito": sai do pai pelo raio, percorre um arco entre os anéis
 * e entra no filho pelo raio dele — linhas que seguem raios e circunferências.
 */
function route(from: MapNode, to: MapNode): string {
  const [x4, y4] = polar(RINGS[to.level], to.angle);
  if (from.level === 0) return `M 0 0 L ${x4} ${y4}`;

  const middle = (RINGS[from.level] + RINGS[to.level]) / 2;
  const [x1, y1] = polar(RINGS[from.level], from.angle);
  const [x2, y2] = polar(middle, from.angle);
  const [x3, y3] = polar(middle, to.angle);
  const delta = angleDelta(from.angle, to.angle);
  const arc = Math.abs(delta) < 0.01 ? `L ${x3} ${y3}` : `A ${middle} ${middle} 0 0 ${delta > 0 ? 1 : 0} ${x3} ${y3}`;
  return `M ${x1} ${y1} L ${x2} ${y2} ${arc} L ${x4} ${y4}`;
}

function node(partial: Omit<MapNode, 'x' | 'y'>): MapNode {
  const [x, y] = polar(RINGS[partial.level], partial.angle);
  return { ...partial, x, y };
}

export function buildSiteMap(): { nodes: MapNode[]; edges: MapEdge[] } {
  const nodes: MapNode[] = [];

  nodes.push(
    node({
      id: 'inicio',
      label: 'Início',
      kind: 'home',
      kindLabel: 'Origem',
      description: 'Ponto de partida: apresentação, projetos em destaque e sobre mim.',
      to: '/',
      level: 0,
      angle: 0,
    }),
  );

  // Anel 1: o catálogo e as seções da página inicial.
  const firstRing = [
    { id: 'projetos', label: 'Projetos', kind: 'page' as const, kindLabel: 'Página', description: 'Catálogo com todos os projetos, busca e filtros por categoria.', to: '/projetos' },
    { id: 'sites', label: 'Web sites', kind: 'page' as const, kindLabel: 'Página', description: 'Por que ter um site, 5 estilos de design e para quem cada um é indicado.', to: '/sites' },
    { id: 'destaques', label: 'Destaques', kind: 'section' as const, kindLabel: 'Seção da página inicial', description: 'Os projetos em destaque na página inicial.', to: '/', state: { section: 'destaques' } },
    { id: 'sobre', label: 'Sobre mim', kind: 'section' as const, kindLabel: 'Seção da página inicial', description: 'Quem eu sou, áreas de atuação, ferramentas e habilidades.', to: '/', state: { section: 'sobre' } },
    { id: 'contato', label: 'Contato', kind: 'section' as const, kindLabel: 'Rodapé', description: 'GitHub, LinkedIn, Instagram e e-mail.', to: '/', state: { section: 'contato' } },
  ];
  firstRing.forEach((item, index) => {
    nodes.push(node({ ...item, parentId: 'inicio', level: 1, angle: -90 + (360 / firstRing.length) * index }));
  });

  // Anéis 2 e 3: categorias e, dentro do setor de cada uma, seus projetos.
  const groups = getProjectsByCategory();
  const sector = 360 / Math.max(groups.length, 1);
  groups.forEach((group, groupIndex) => {
    const categoryAngle = -90 + sector / 2 + sector * groupIndex;
    const categoryId = `categoria-${group.id}`;
    const count = group.projects.length;
    nodes.push(
      node({
        id: categoryId,
        label: group.label,
        kind: 'category',
        kindLabel: 'Categoria',
        description: `${categories[group.id].description ?? ''} ${count} ${count === 1 ? 'projeto' : 'projetos'}.`.trim(),
        to: `/projetos?categoria=${group.id}`,
        parentId: 'projetos',
        level: 2,
        angle: categoryAngle,
      }),
    );

    const spread = Math.min(22, (sector * 0.8) / Math.max(count, 1));
    group.projects.forEach((project, projectIndex) => {
      nodes.push(
        node({
          id: `projeto-${project.slug}`,
          label: project.name,
          kind: 'project',
          kindLabel: 'Projeto',
          description: project.shortDescription,
          to: getProjectPath(project),
          parentId: categoryId,
          level: 3,
          angle: categoryAngle + (projectIndex - (count - 1) / 2) * spread,
        }),
      );
    });
  });

  const byId = new Map(nodes.map((item) => [item.id, item]));
  const edges: MapEdge[] = nodes
    .filter((item) => item.parentId)
    .map((item) => {
      const parent = byId.get(item.parentId!)!;
      return { id: `${parent.id}->${item.id}`, from: parent.id, to: item.id, level: item.level, d: route(parent, item) };
    });

  return { nodes, edges };
}

/** Ids dos nós e arestas no caminho da origem até o nó informado. */
export function getTrail(nodes: MapNode[], id: string | null): { nodeIds: Set<string>; edgeIds: Set<string> } {
  const nodeIds = new Set<string>();
  const edgeIds = new Set<string>();
  const byId = new Map(nodes.map((item) => [item.id, item]));
  let current = id ? byId.get(id) : undefined;
  while (current) {
    nodeIds.add(current.id);
    if (current.parentId) edgeIds.add(`${current.parentId}->${current.id}`);
    current = current.parentId ? byId.get(current.parentId) : undefined;
  }
  return { nodeIds, edgeIds };
}
