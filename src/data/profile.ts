import type { Profile } from '../types/profile';
import portrait from '../assets/images/victor.webp';

/**
 * Dados pessoais exibidos na Home (Hero e Sobre) e no rodapé.
 *
 * Itens com `provisional: true` exibem o selo "Texto provisório" no site.
 * Ao substituir pelo seu texto definitivo, remova o `provisional: true`.
 *
 * Links vazios ('') não são exibidos.
 */
export const profile: Profile = {
  name: 'Victor Gabriel',

  photo: {
    src: portrait,
    alt: 'Foto de Victor Gabriel, de óculos e blazer preto, com os braços cruzados',
  },

  role: {
    text: 'Web, mobile, design, vídeo, imagem e automação',
  },

  headline: {
    text: 'Crio soluções digitais do código ao visual: aplicativos, sites, design, vídeos e automações.',
    provisional: true,
  },

  intro: {
    text: 'Desenvolvedor de soluções em Business Intelligence, software, automações e sites para aumentar o alcance da sua empresa.',
  },

  about: [
    {
      text: 'Trabalho com programação web e mobile, design, edição de vídeo, edição de imagem e automação.',
    },
    {
      text: 'Formado em Gestão da Tecnologia da Informação (GTI) pelo Uniaene. Tenho experiência consolidada na criação de relatórios institucionais, automação de fluxos de trabalho e desenvolvimento de sites e sistemas. Minha atuação une análise de dados, programação e conhecimento em infraestrutura de transmissões ao vivo.',
    },
  ],

  /** Áreas de atuação (seção "Sobre mim"). */
  interests: {
    items: ['Programação web', 'Programação mobile', 'Design', 'Edição de vídeo', 'Edição de imagem', 'Automação'],
  },

  stack: {
    groups: [
      { title: 'Desenvolvimento', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Python'] },
      { title: 'Dados e BI', items: ['Power BI', 'DAX', 'Power Query', 'SQL'] },
      { title: 'Automação e transmissão', items: ['n8n', 'OBS Studio'] },
    ],
  },

  skills: {
    items: ['Business Intelligence', 'Automação com n8n', 'Desenvolvimento web', 'Produção de transmissões ao vivo'],
  },

  links: {
    github: 'https://github.com/0victor73',
    linkedin: 'https://www.linkedin.com/in/victor-gabriel-2404b4287/',
    instagram: 'https://www.instagram.com/https.victor073/',
    email: 'victorgabrielferreirapinto@gmail.com',
    whatsapp: '5598992425254',
  },
};
