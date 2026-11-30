import { useMemo, useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { buildSiteMap, getTrail, RINGS, type MapNode } from '../../utils/siteMap';
import { cx } from '../../utils/cx';
import { GlassCard } from '../ui/GlassCard';
import styles from './SiteMap.module.css';

const VIEWBOX = '-660 -560 1320 1120';
const DECOR_RINGS = [70, 120, RINGS[1], 238, RINGS[2], 375, RINGS[3], 505];
const SPOKES = Array.from({ length: 36 }, (_, index) => index * 10);
const TICKS = Array.from({ length: 120 }, (_, index) => index * 3);

function truncate(text: string, max = 32): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

/**
 * Posição do rótulo. Páginas e projetos ficam para fora do anel, alinhados ao
 * lado do círculo; categorias ficam centralizadas acima/abaixo do losango,
 * para não cobrir os projetos vizinhos.
 */
function labelPlacement(node: MapNode) {
  if (node.level === 0) return { x: 0, y: 62, anchor: 'middle' as const };
  const rad = (node.angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  if (node.kind === 'category') return { x: 0, y: sin < 0 ? -28 : 38, anchor: 'middle' as const };

  const offset = node.level === 3 ? 24 : 30;
  const anchor = cos > 0.3 ? ('start' as const) : cos < -0.3 ? ('end' as const) : ('middle' as const);
  return { x: cos * offset, y: sin * offset + (Math.abs(sin) > 0.7 ? sin * 8 : 5), anchor };
}

/** Forma do ponto conforme o tipo: círculo duplo (origem), hexágono (páginas), losango (categorias), círculo (projetos). */
function NodeShape({ node }: { node: MapNode }) {
  switch (node.kind) {
    case 'home':
      return (
        <>
          <circle r={44} className={styles.homeRing} />
          <circle r={30} className={styles.homeCore} />
          <circle r={9} className={styles.homeDot} />
        </>
      );
    case 'category':
      return <rect x={-11} y={-11} width={22} height={22} rx={3} transform="rotate(45)" className={styles.core} />;
    case 'project':
      return <circle r={9} className={styles.core} />;
    default:
      return <polygon points="0,-15 13,-7.5 13,7.5 0,15 -13,7.5 -13,-7.5" className={styles.core} />;
  }
}

/**
 * Mapa do site em estilo futurista: a origem é a página inicial e cada anel
 * concêntrico guarda um nível de páginas. Linhas de luz partem da origem.
 */
export function SiteMap() {
  const navigate = useNavigate();
  const { nodes, edges } = useMemo(buildSiteMap, []);
  const [activeId, setActiveId] = useState<string | null>(null);
  const trail = useMemo(() => getTrail(nodes, activeId), [nodes, activeId]);
  const active = nodes.find((item) => item.id === activeId) ?? nodes[0];

  const counts = {
    projetos: nodes.filter((item) => item.kind === 'project').length,
    categorias: nodes.filter((item) => item.kind === 'category').length,
    pontos: nodes.length,
  };

  const open = (event: MouseEvent, node: MapNode) => {
    event.preventDefault();
    navigate(node.to, { state: node.state });
  };

  return (
    <div className={styles.layout}>
      <div className={styles.stage} onMouseLeave={() => setActiveId(null)}>
        <svg viewBox={VIEWBOX} className={cx(styles.svg, activeId && styles.focusing)} role="group" aria-labelledby="mapa-svg-titulo">
          <title id="mapa-svg-titulo">Mapa do site: a página inicial no centro e as demais páginas em anéis ao redor</title>

          <defs>
            <filter id="map-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="map-core-glow">
              <stop offset="0%" stopColor="rgba(205, 189, 253, 0.35)" />
              <stop offset="60%" stopColor="rgba(149, 122, 230, 0.08)" />
              <stop offset="100%" stopColor="rgba(149, 122, 230, 0)" />
            </radialGradient>
          </defs>

          {/* Grade polar decorativa */}
          <g aria-hidden="true">
            <circle r={RINGS[3] + 80} fill="url(#map-core-glow)" />
            {SPOKES.map((angle) => (
              <line
                key={angle}
                x1={0}
                y1={-60}
                x2={0}
                y2={-505}
                transform={`rotate(${angle})`}
                className={angle % 90 === 0 ? styles.spokeMajor : styles.spoke}
              />
            ))}
            {DECOR_RINGS.map((radius) => (
              <circle
                key={radius}
                r={radius}
                className={(RINGS as readonly number[]).includes(radius) ? styles.ringMain : styles.ring}
              />
            ))}
            <g className={styles.spin}>
              {TICKS.map((angle) => (
                <line
                  key={angle}
                  x1={0}
                  y1={-520}
                  x2={0}
                  y2={angle % 15 === 0 ? -536 : -527}
                  transform={`rotate(${angle})`}
                  className={styles.tick}
                />
              ))}
            </g>
            <g className={styles.spinReverse}>
              <circle r={96} className={styles.dashRing} />
            </g>
          </g>

          {/* Conexões a partir da origem */}
          <g aria-hidden="true">
            {edges.map((edge, index) => {
              const lit = trail.edgeIds.has(edge.id);
              return (
                <g key={edge.id} className={cx(styles.edge, lit && styles.edgeLit)}>
                  <motion.path
                    d={edge.d}
                    className={styles.edgeLine}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.2 + (edge.level - 1) * 0.45, ease: 'easeOut' }}
                  />
                  <path
                    d={edge.d}
                    pathLength={100}
                    className={styles.pulse}
                    style={{ animationDelay: `${1.6 + edge.level * 0.5 + (index % 5) * 0.35}s` }}
                  />
                </g>
              );
            })}
          </g>

          {/* Pontos (cada um é um link) */}
          <g>
            {nodes.map((node) => {
              const label = labelPlacement(node);
              const lit = trail.nodeIds.has(node.id);
              return (
                <motion.a
                  key={node.id}
                  href={`#${node.to}`}
                  aria-label={`${node.label} — ${node.kindLabel}`}
                  className={cx(styles.node, styles[node.kind], lit && styles.nodeLit)}
                  onClick={(event) => open(event, node)}
                  onMouseEnter={() => setActiveId(node.id)}
                  onFocus={() => setActiveId(node.id)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + node.level * 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <g transform={`translate(${node.x} ${node.y})`}>
                    <circle r={node.level === 0 ? 56 : 26} className={styles.hit} />
                    {node.level > 0 && <circle r={node.level === 3 ? 16 : 22} className={styles.halo} />}
                    <NodeShape node={node} />
                    <text x={label.x} y={label.y} textAnchor={label.anchor} className={cx(styles.label, styles[`label${node.level}`])}>
                      {truncate(node.label)}
                    </text>
                  </g>
                </motion.a>
              );
            })}
          </g>
        </svg>
      </div>

      <GlassCard as="aside" variant="glass" padding="md" className={styles.panel} aria-live="polite">
        <p className={styles.panelKind}>
          <span className={styles.panelDot} aria-hidden="true" />
          {active.kindLabel}
        </p>
        <h2 className={styles.panelTitle}>{active.label}</h2>
        <p className={styles.panelText}>{active.description}</p>
        <p className={styles.panelPath}>
          <span aria-hidden="true">&gt; </span>
          {`#${active.to}`}
          {active.state?.section ? ` · ${active.state.section}` : ''}
        </p>

        <dl className={styles.stats}>
          <div>
            <dt>Pontos</dt>
            <dd>{counts.pontos}</dd>
          </div>
          <div>
            <dt>Categorias</dt>
            <dd>{counts.categorias}</dd>
          </div>
          <div>
            <dt>Projetos</dt>
            <dd>{counts.projetos}</dd>
          </div>
        </dl>
      </GlassCard>

      <nav aria-label="Todas as páginas" className={styles.list}>
        {LIST_GROUPS.map((group) => {
          const items = nodes.filter((item) => group.kinds.includes(item.kind));
          if (items.length === 0) return null;
          return (
            <div key={group.title} className={styles.listGroup}>
              <h2 className={styles.listTitle}>{group.title}</h2>
              <ul className={styles.listItems}>
                {items.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.to}`} className={styles.listLink} onClick={(event) => open(event, item)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>
    </div>
  );
}

const LIST_GROUPS: { title: string; kinds: MapNode['kind'][] }[] = [
  { title: 'Páginas e seções', kinds: ['home', 'page', 'section'] },
  { title: 'Categorias', kinds: ['category'] },
  { title: 'Projetos', kinds: ['project'] },
];
