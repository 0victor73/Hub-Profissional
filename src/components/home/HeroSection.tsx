import { motion } from 'motion/react';
import { profile } from '../../data/profile';
import { allProjects, getCategoriesInUse } from '../../utils/projects';
import { PageContainer } from '../layout/PageContainer';
import { ProvisionalTag } from '../ui/ProvisionalTag';
import { HeroVisual } from './HeroVisual';
import styles from './HeroSection.module.css';

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function HeroSection() {
  const [firstName, ...rest] = profile.name.split(' ');
  const hasProvisional = profile.role.provisional || profile.headline.provisional || profile.intro.provisional;

  const stats = [
    { value: allProjects.length, label: allProjects.length === 1 ? 'projeto' : 'projetos' },
    { value: getCategoriesInUse().length, label: 'categorias' },
  ];

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <PageContainer size="wide" className={styles.inner}>
        <motion.div
          className={styles.text}
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
        >
          <motion.p variants={item} className={styles.eyebrow}>
            <span className={styles.signal} aria-hidden="true" />
            {profile.role.text}
          </motion.p>

          <motion.h1 variants={item} id="hero-title" className={styles.title}>
            <span className={styles.hello}>Olá, eu sou</span>
            <span className="text-gradient">
              {firstName} {rest.join(' ')}
            </span>
          </motion.h1>

          <motion.p variants={item} className={styles.headline}>
            {profile.headline.text}
          </motion.p>

          <motion.p variants={item} className={styles.intro}>
            {profile.intro.text}
          </motion.p>

          {/* Lembrete só para o modo de desenvolvimento; não aparece no site publicado */}
          {import.meta.env.DEV && hasProvisional && (
            <motion.div variants={item}>
              <ProvisionalTag label="Textos provisórios — edite em src/data/profile.ts" />
            </motion.div>
          )}

          <motion.dl variants={item} className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt className="visually-hidden">{stat.label}</dt>
                <dd>
                  <span className={styles.statValue}>{String(stat.value).padStart(2, '0')}</span>
                  <span className={styles.statLabel} aria-hidden="true">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>

          {/* Convite para rolar: o conteúdo vai sendo revelado, sem botões */}
          <motion.p variants={item} className={styles.scrollHint} aria-hidden="true">
            <span className={styles.mouse}>
              <span className={styles.wheel} />
            </span>
            Role para explorar
          </motion.p>
        </motion.div>

        <HeroVisual />
      </PageContainer>
    </section>
  );
}
