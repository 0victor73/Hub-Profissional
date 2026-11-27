import { AnimatePresence, motion } from 'motion/react';
import type { HubProject } from '../../utils/projects';
import { cx } from '../../utils/cx';
import { ProjectCard } from './ProjectCard';
import styles from './ProjectGrid.module.css';

interface ProjectGridProps {
  projects: HubProject[];
  headingLevel?: 'h2' | 'h3';
  /** Anima a entrada quando a grade entra na tela (Home) em vez de ao montar. */
  revealOnScroll?: boolean;
  className?: string;
}

export function ProjectGrid({ projects, headingLevel = 'h3', revealOnScroll = false, className }: ProjectGridProps) {
  return (
    <ul className={cx(styles.grid, className)} role="list">
      <AnimatePresence mode="popLayout" initial={revealOnScroll ? false : true}>
        {projects.map((project, index) => (
          <motion.li
            key={project.id}
            layout
            className={styles.item}
            initial={{ opacity: 0, y: 24 }}
            {...(revealOnScroll
              ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' } }
              : { animate: { opacity: 1, y: 0 } })}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCard project={project} headingLevel={headingLevel} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
