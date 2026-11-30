import { Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import { profile } from '../../data/profile';
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from '../../assets/icons/BrandIcons';
import { buildWhatsAppLink } from '../../utils/whatsapp';
import { Logo } from '../ui/Logo';
import { PageContainer } from './PageContainer';
import styles from './Footer.module.css';

interface ContactLink {
  label: string;
  href: string;
  icon: ReactNode;
  external: boolean;
}

function getContactLinks(): ContactLink[] {
  const { github, linkedin, instagram, email, whatsapp } = profile.links;
  const links: ContactLink[] = [];
  if (whatsapp) {
    links.push({
      label: 'WhatsApp',
      href: buildWhatsAppLink(whatsapp, 'Olá, Victor! Vi seu portfólio e gostaria de conversar.'),
      icon: <WhatsappIcon />,
      external: true,
    });
  }
  if (github) links.push({ label: 'GitHub', href: github, icon: <GithubIcon />, external: true });
  if (linkedin) links.push({ label: 'LinkedIn', href: linkedin, icon: <LinkedinIcon />, external: true });
  if (instagram) links.push({ label: 'Instagram', href: instagram, icon: <InstagramIcon />, external: true });
  if (email) links.push({ label: 'E-mail', href: `mailto:${email}`, icon: <Mail size={18} aria-hidden="true" />, external: false });
  return links;
}

export function Footer() {
  const contactLinks = getContactLinks();
  const year = new Date().getFullYear();

  return (
    <footer id="contato" className={styles.footer}>
      <PageContainer size="wide">
        <div className={styles.panel}>
          <div className={styles.brand}>
            <Logo />
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.role}>{profile.role.text}</p>
          </div>

          {contactLinks.length > 0 && (
            <div className={styles.column}>
              <h2 className={styles.heading}>Contato</h2>
              <ul className={styles.social}>
                {contactLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={styles.socialLink}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <span className={styles.socialIcon} aria-hidden="true">{link.icon}</span>
                      {link.label}
                      {link.external && <span className="visually-hidden"> (abre em nova aba)</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {profile.name}. Todos os direitos reservados.
          </p>
          <p className={styles.made}>Hub Profissional · feito com React e Vite</p>
        </div>
      </PageContainer>
    </footer>
  );
}
