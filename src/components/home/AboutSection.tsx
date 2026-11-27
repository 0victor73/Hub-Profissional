import { Compass, Cpu, Lightbulb, Target } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { profile } from '../../data/profile';
import { PageContainer } from '../layout/PageContainer';
import { CheckList } from '../projects/FeatureList';
import { TechnologyChips } from '../projects/TechnologyList';
import { FloatingElement } from '../ui/FloatingElement';
import { GlassCard } from '../ui/GlassCard';
import { ProvisionalTag } from '../ui/ProvisionalTag';
import { Reveal } from '../ui/Reveal';
import { SectionTitle } from '../ui/SectionTitle';
import styles from './AboutSection.module.css';

function CardHeading({ icon: Icon, title, provisional }: { icon: LucideIcon; title: string; provisional?: boolean }) {
  return (
    <div className={styles.cardHeading}>
      <span className={styles.cardIcon} aria-hidden="true">
        <Icon size={18} />
      </span>
      <h3 className={styles.cardTitle}>{title}</h3>
      {provisional && <ProvisionalTag className={styles.tag} />}
    </div>
  );
}

function Tile({ className, children, delay }: { className?: string; children: ReactNode; delay?: number }) {
  return (
    <Reveal className={className} delay={delay}>
      <GlassCard variant="raised" padding="md" className={styles.tile}>
        {children}
      </GlassCard>
    </Reveal>
  );
}

export function AboutSection() {
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
  const aboutProvisional = profile.about.some((paragraph) => paragraph.provisional);

  return (
    <section id="sobre" className={styles.section} aria-labelledby="sobre-titulo">
      <PageContainer size="wide">
        <SectionTitle
          id="sobre-titulo"
          eyebrow="Sobre mim"
          title="Tecnologia, desenvolvimento e soluções digitais"
          description="Um pouco sobre quem está por trás dos projetos."
        />

        <div className={styles.bento}>
          <Tile className={styles.intro}>
            <div className={styles.avatarWrap} aria-hidden="true">
              <FloatingElement shape="spark" size={22} style={{ top: '-6px', right: '-10px' }} duration={3.4} />
              <span className={styles.avatar}>{initials}</span>
            </div>
            <CardHeading icon={Compass} title={`Olá, sou ${profile.name}`} provisional={aboutProvisional} />
            <div className={styles.paragraphs}>
              {profile.about.map((paragraph) => (
                <p key={paragraph.text}>{paragraph.text}</p>
              ))}
            </div>
          </Tile>

          <Tile className={styles.interests} delay={0.08}>
            <CardHeading icon={Lightbulb} title="Áreas de interesse" provisional={profile.interests.provisional} />
            <ul className={styles.interestList}>
              {profile.interests.items.map((interest) => (
                <li key={interest} className={styles.interest}>
                  <span className={styles.interestDot} aria-hidden="true" />
                  {interest}
                </li>
              ))}
            </ul>
          </Tile>

          <Tile className={styles.stack} delay={0.16}>
            <CardHeading icon={Cpu} title="Tecnologias e ferramentas" provisional={profile.stack.provisional} />
            <div className={styles.stackGroups}>
              {profile.stack.groups.map((group) => (
                <div key={group.title} className={styles.stackGroup}>
                  <h4 className={styles.stackTitle}>{group.title}</h4>
                  <TechnologyChips items={group.items} size="sm" label={group.title} />
                </div>
              ))}
            </div>
          </Tile>

          <Tile className={styles.skills} delay={0.24}>
            <CardHeading icon={Target} title="Habilidades" provisional={profile.skills.provisional} />
            <CheckList items={profile.skills.items} />
          </Tile>
        </div>
      </PageContainer>
    </section>
  );
}
