import { Clock, FolderOpen, KeyRound, MessageCircle, Search, ShieldCheck, type LucideIcon } from 'lucide-react';

/* Conteúdo da página "Web sites": motivos para ter um site e os modelos de estilo. */

export type WebsiteStyleId = 'minimalista' | 'corporativo' | 'criativo' | 'tecnologico' | 'elegante';

export interface WebsiteModel {
  id: WebsiteStyleId;
  name: string;
  description: string;
  /** Para quem o estilo é indicado. */
  idealFor: string[];
  /** Textos de exemplo exibidos dentro da prévia. */
  preview: {
    role: string;
    headline: string;
    cta: string;
  };
}

export interface WebsiteReason {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const websiteReasons: WebsiteReason[] = [
  {
    icon: ShieldCheck,
    title: 'Credibilidade imediata',
    text: 'Um site com o seu nome passa profissionalismo e mostra que você leva o seu trabalho a sério.',
  },
  {
    icon: Search,
    title: 'Encontrado no Google',
    text: 'Quando alguém pesquisa seu nome ou seu serviço, é o seu site que aparece — com as informações que você escolheu.',
  },
  {
    icon: Clock,
    title: 'Aberto 24 horas',
    text: 'Seu trabalho fica disponível o tempo todo, apresentando você mesmo enquanto você descansa.',
  },
  {
    icon: KeyRound,
    title: 'Um espaço só seu',
    text: 'Sem depender de algoritmos: o conteúdo é seu, organizado do seu jeito e sem concorrentes ao lado.',
  },
  {
    icon: FolderOpen,
    title: 'Portfólio organizado',
    text: 'Seus melhores trabalhos, serviços e depoimentos reunidos em um só link, fácil de compartilhar.',
  },
  {
    icon: MessageCircle,
    title: 'Contato em um clique',
    text: 'Botões de WhatsApp, e-mail e redes sociais levam o visitante direto até você.',
  },
];

export const websiteModels: WebsiteModel[] = [
  {
    id: 'minimalista',
    name: 'Minimalista',
    description:
      'Muito espaço em branco, tipografia limpa e nada além do essencial. O conteúdo é o protagonista e a navegação fica leve e direta.',
    idealFor: ['Arquitetos e designers de interiores', 'Consultores', 'Fotógrafos', 'Quem quer transmitir sofisticação discreta'],
    preview: { role: 'Arquitetura & Interiores', headline: 'Espaços que contam histórias.', cta: 'Ver projetos' },
  },
  {
    id: 'corporativo',
    name: 'Corporativo',
    description:
      'Estrutura organizada, cores sóbrias e foco em confiança. Deixa claro quem você é, o que faz e como contratar seus serviços.',
    idealFor: ['Advogados e contadores', 'Clínicas e consultórios', 'Prestadores de serviço', 'Escritórios e empresas'],
    preview: { role: 'Advocacia & Consultoria', headline: 'Segurança jurídica para você.', cta: 'Agendar consulta' },
  },
  {
    id: 'criativo',
    name: 'Criativo',
    description:
      'Cores vibrantes, tipografia grande e composições ousadas. Um site que mostra personalidade logo no primeiro segundo.',
    idealFor: ['Designers e ilustradores', 'Artistas e músicos', 'Criadores de conteúdo', 'Marcas jovens e eventos'],
    preview: { role: 'Design & Ilustração', headline: 'Ideias que saltam da tela!', cta: 'Bora criar' },
  },
  {
    id: 'tecnologico',
    name: 'Tecnológico',
    description:
      'Fundo escuro, brilhos neon e detalhes futuristas. Passa a sensação de inovação e domínio técnico.',
    idealFor: ['Desenvolvedores', 'Startups e produtos digitais', 'Gamers e streamers', 'Empresas de tecnologia'],
    preview: { role: 'Desenvolvimento de software', headline: 'Código que move o futuro.', cta: 'Iniciar projeto' },
  },
  {
    id: 'elegante',
    name: 'Elegante',
    description:
      'Tons sofisticados, detalhes dourados e tipografia serifada. Transmite exclusividade e cuidado com cada detalhe.',
    idealFor: ['Estética e beleza', 'Moda e joalheria', 'Gastronomia e confeitaria', 'Casamentos e eventos'],
    preview: { role: 'Estética & Bem-estar', headline: 'A arte de cuidar de você.', cta: 'Reservar horário' },
  },
];

/** Mensagem enviada pelo botão "Quero o meu web site". */
export const websiteWhatsAppMessage = 'Olá, Victor! Vi os modelos de web site no seu portfólio e quero o meu.';
