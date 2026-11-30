import { MessageCircle } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { BrowserFrame } from '../components/websites/BrowserFrame';
import { WebsiteModelShowcase } from '../components/websites/WebsiteModelShowcase';
import { WebsitePreview } from '../components/websites/WebsitePreview';
import { Button } from '../components/ui/Button';
import { FloatingElement } from '../components/ui/FloatingElement';
import { GlassCard } from '../components/ui/GlassCard';
import { Reveal } from '../components/ui/Reveal';
import { SectionTitle } from '../components/ui/SectionTitle';
import { profile } from '../data/profile';
import { websiteModels, websiteReasons, websiteWhatsAppMessage } from '../data/websites';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { buildWhatsAppLink } from '../utils/whatsapp';
import styles from './Websites.module.css';

/** Três estilos exibidos em leque no topo da página. */
const HERO_STYLES = ['tecnologico', 'criativo', 'elegante'] as const;

/** Página de web sites: por que ter um site, 5 estilos e o contato pelo WhatsApp. */
export function Websites() {
  useDocumentTitle('Web sites');
  const whatsappLink = buildWhatsAppLink(profile.links.whatsapp, websiteWhatsAppMessage);
  const heroModels = HERO_STYLES.map((id) => websiteModels.find((model) => model.id === id)!).filter(Boolean);

  return (
    <PageContainer size="wide" className={styles.page}>
      {/* Abertura */}
      <section className={styles.hero} aria-labelledby="sites-titulo">
        <div className={styles.heroText}>
          <SectionTitle
            as="h1"
            id="sites-titulo"
            eyebrow="Web sites"
            title="Seu nome merece um endereço na internet"
            description="Crio web sites para profissionais que querem se apresentar bem, ser encontrados com facilidade e transformar visitas em contatos."
            className={styles.heroTitle}
          />
        </div>

        <div className={styles.fan} aria-hidden="true">
          <FloatingElement shape="orb" size={90} style={{ top: '-4%', right: '2%' }} duration={9} />
          <FloatingElement shape="ring" size={110} style={{ bottom: '-6%', left: '-2%' }} delay={1.2} rotate={-14} hideOnMobile />
          {heroModels.map((model, index) => (
            <div key={model.id} className={styles.fanItem} data-position={index}>
              <BrowserFrame label={`Prévia do estilo ${model.name}`}>
                <WebsitePreview model={model} />
              </BrowserFrame>
            </div>
          ))}
        </div>
      </section>

      {/* Por que ter um site */}
      <section className={styles.section} aria-labelledby="motivos-titulo">
        <SectionTitle
          id="motivos-titulo"
          eyebrow="Promoção pessoal"
          title="Por que ter um web site?"
          description="Redes sociais mudam de regra o tempo todo. Um web site é o seu endereço próprio na internet: o lugar onde você decide como quer ser apresentado."
        />
        <ul className={styles.reasons} role="list">
          {websiteReasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <li key={reason.title}>
                <Reveal delay={(index % 3) * 0.08}>
                  <GlassCard variant="raised" padding="md" className={styles.reason}>
                    <span className={styles.reasonIcon} aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <h3 className={styles.reasonTitle}>{reason.title}</h3>
                    <p className={styles.reasonText}>{reason.text}</p>
                  </GlassCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Estilos */}
      <section className={styles.section} aria-labelledby="modelos-titulo">
        <SectionTitle
          id="modelos-titulo"
          eyebrow="Modelos"
          title="5 estilos para o seu site"
          description="Cada estilo comunica algo diferente. Veja os exemplos e descubra qual combina com você e com o seu público."
        />
        <div className={styles.models}>
          {websiteModels.map((model, index) => (
            <WebsiteModelShowcase key={model.id} model={model} index={index} />
          ))}
        </div>
      </section>

      {/* Chamada final: único botão da página */}
      <section className={styles.section} aria-labelledby="cta-titulo">
        <Reveal>
          <GlassCard variant="glass" padding="lg" className={styles.cta}>
            <FloatingElement shape="spark" size={26} style={{ top: '14%', right: '10%' }} duration={3.6} />
            <FloatingElement shape="orb" size={70} style={{ bottom: '-20px', left: '6%' }} duration={8} hideOnMobile />
            <h2 id="cta-titulo" className={styles.ctaTitle}>
              Vamos criar o seu?
            </h2>
            <p className={styles.ctaText}>
              Me chame no WhatsApp, conte um pouco sobre você e qual estilo mais combinou. A partir daí, eu cuido do resto.
            </p>
            <Button href={whatsappLink} variant="primary" size="lg" icon={MessageCircle}>
              Quero o meu web site
            </Button>
          </GlassCard>
        </Reveal>
      </section>
    </PageContainer>
  );
}
