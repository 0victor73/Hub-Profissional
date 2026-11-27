import { motion } from 'motion/react';
import { categories } from '../../data/projects';
import { profile } from '../../data/profile';
import { getCategoriesInUse } from '../../utils/projects';
import { FloatingElement } from '../ui/FloatingElement';
import styles from './HeroVisual.module.css';

/**
 * Composição da Hero: retrato à frente de um arco de vidro, com objetos 3D
 * flutuando ao redor e um cartão com as categorias de projetos.
 */
export function HeroVisual() {
  const categoriesInUse = getCategoriesInUse();
  const photo = profile.photo;

  return (
    <motion.div
      className={styles.visual}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.halo} aria-hidden="true" />

      <FloatingElement shape="orb" size={110} style={{ top: '6%', right: '2%' }} duration={9} />
      <FloatingElement shape="ring" size={140} style={{ bottom: '16%', left: '-4%' }} delay={1.4} rotate={-14} distance={18} />
      <FloatingElement shape="cube" size={58} style={{ top: '14%', left: '6%' }} delay={0.8} rotate={18} hideOnMobile />
      <FloatingElement shape="spark" size={26} style={{ top: '40%', right: '4%' }} delay={0.4} duration={3.6} />
      <FloatingElement shape="pill" size={46} style={{ top: '2%', left: '30%' }} delay={2} duration={8} hideOnMobile />

      <div className={styles.stage}>
        <div className={styles.arch} aria-hidden="true" />
        {photo && (
          <img
            src={photo.src}
            alt={photo.alt}
            className={styles.portrait}
            width={820}
            height={1248}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        )}
      </div>

      {categoriesInUse.length > 0 && (
        <div className={styles.chipPanel} aria-hidden="true">
          {categoriesInUse.map((category) => {
            const Icon = categories[category.id].icon;
            return (
              <span key={category.id} className={styles.chip}>
                <Icon size={14} />
                {category.label}
              </span>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
