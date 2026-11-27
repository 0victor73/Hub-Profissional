import { Bot, Globe, Smartphone, Wrench } from 'lucide-react';
import type { CategoryDefinition, Project, ProjectStatus } from '../types/project';

/* ==========================================================================
   CADASTRO DE PROJETOS
   --------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser alterado para adicionar um projeto.
   Ao incluir um item em `projects`, ele aparece automaticamente:
     • na página "Explorar projetos" (/#/projetos), na busca e nos filtros;
     • na sidebar, agrupado pela categoria;
     • na Home, se `featured: true`;
     • em sua própria página: /#/projetos/<slug>.

   Imagens: coloque os arquivos em `public/projects/<slug>/` e informe o caminho
   SEM barra inicial, por exemplo: 'projects/meu-app/capa.png'.
   Campos opcionais que ficarem de fora são ocultados na interface.
   ========================================================================== */

/** Categorias disponíveis. Para criar uma nova, adicione uma entrada aqui. */
export const categories = {
  web: { label: 'Aplicações web', description: 'Sites, sistemas e aplicações para navegador.', icon: Globe },
  mobile: { label: 'Apps mobile', description: 'Aplicativos para celular e tablet.', icon: Smartphone },
  ferramentas: { label: 'Ferramentas', description: 'Utilitários e ferramentas de produtividade.', icon: Wrench },
  automacao: { label: 'Automação', description: 'Scripts, bots e integrações.', icon: Bot },
} satisfies Record<string, CategoryDefinition>;

export type CategoryId = keyof typeof categories;

/** Rótulos dos status exibidos na interface. */
export const projectStatuses: Record<ProjectStatus, string> = {
  concluido: 'Concluído',
  'em-desenvolvimento': 'Em desenvolvimento',
  'em-pausa': 'Em pausa',
  planejado: 'Planejado',
};

export const projects: Project<CategoryId>[] = [
  {
    id: 'hub-profissional',
    slug: 'hub-profissional',
    name: 'Hub Profissional',
    shortDescription:
      'Site pessoal que reúne meus projetos e aplicativos em uma vitrine interativa, com páginas individuais para cada trabalho.',
    description:
      'O Hub Profissional é a central de apresentação dos meus projetos. Ele reúne aplicativos, ferramentas e experiências de desenvolvimento em um único lugar, com uma identidade visual própria que combina Soft UI e Glassmorphism.\n\nToda a navegação — catálogo, busca, filtros, sidebar e páginas individuais — é gerada a partir de um único arquivo de dados, o que torna o cadastro de novos projetos simples e seguro.',
    category: 'web',
    status: 'em-desenvolvimento',
    year: 2026,
    featured: true,
    coverImage: 'projects/hub-profissional/cover.svg',
    thumbnail: 'projects/hub-profissional/thumb.svg',
    gallery: [
      {
        src: 'projects/hub-profissional/gallery-1.svg',
        alt: 'Ilustração da página inicial do Hub Profissional, com apresentação e projetos em destaque',
        caption: 'Página inicial',
      },
      {
        src: 'projects/hub-profissional/gallery-2.svg',
        alt: 'Ilustração do catálogo de projetos com busca e filtros por categoria',
        caption: 'Catálogo de projetos',
      },
      {
        src: 'projects/hub-profissional/gallery-3.svg',
        alt: 'Ilustração da versão mobile com o menu lateral aberto',
        caption: 'Navegação no celular',
      },
    ],
    problem:
      'Projetos espalhados em repositórios e links soltos dificultam que outras pessoas conheçam o trabalho de forma organizada.',
    goal: 'Oferecer uma vitrine única, bonita e fácil de manter, em que cada projeto tenha uma página com contexto, imagens, recursos e links.',
    audience: 'Recrutadores, clientes, colegas de profissão e qualquer pessoa interessada nos meus trabalhos.',
    technologies: {
      languages: ['TypeScript', 'CSS', 'HTML'],
      frameworks: ['React', 'Vite'],
      libraries: ['React Router', 'Motion', 'Lucide React'],
      tools: ['GitHub Actions', 'GitHub Pages'],
    },
    features: [
      'Catálogo de projetos com busca e filtros por categoria',
      'Sidebar de navegação com índice de projetos por categoria',
      'Páginas individuais geradas automaticamente a partir dos dados',
      'Galeria de imagens com visualização ampliada',
    ],
    differentiators: [
      'Cadastro de projetos centralizado em um único arquivo tipado',
      'Identidade visual própria em Soft UI e Glassmorphism',
    ],
    characteristics: [
      'Site 100% estático, publicado no GitHub Pages',
      'Responsivo, navegável por teclado e compatível com movimento reduzido',
    ],
  },

  /* ------------------------------------------------------------------------
     Os cadastros abaixo são EXEMPLOS (placeholder: true) para demonstrar
     categorias, filtros e navegação. Substitua pelos seus projetos reais
     ou remova-os.
     ------------------------------------------------------------------------ */
  {
    id: 'exemplo-app-mobile',
    slug: 'exemplo-app-mobile',
    name: 'Exemplo · App mobile',
    shortDescription:
      'Cadastro de exemplo para um aplicativo mobile. Substitua pelo nome, descrição e imagens de um projeto real.',
    description:
      'Este é um cadastro de exemplo, criado apenas para demonstrar como uma página de projeto é exibida no Hub Profissional.\n\nPara usá-lo, edite este item em src/data/projects.ts com as informações do seu aplicativo, ou remova-o.',
    category: 'mobile',
    status: 'planejado',
    year: 2026,
    featured: true,
    coverImage: 'projects/exemplo-app-mobile/cover.svg',
    gallery: [
      { src: 'projects/exemplo-app-mobile/gallery-1.svg', alt: 'Imagem provisória de uma tela de aplicativo mobile', caption: 'Imagem provisória' },
      { src: 'projects/exemplo-app-mobile/gallery-2.svg', alt: 'Imagem provisória de uma segunda tela de aplicativo mobile', caption: 'Imagem provisória' },
    ],
    problem: 'Descreva aqui o problema que o aplicativo resolve.',
    goal: 'Descreva aqui o objetivo do aplicativo.',
    audience: 'Descreva aqui o público-alvo.',
    technologies: { frameworks: ['Exemplo: React Native'], languages: ['Exemplo: TypeScript'] },
    features: ['Recurso de exemplo 1', 'Recurso de exemplo 2', 'Recurso de exemplo 3'],
    placeholder: true,
  },
  {
    id: 'exemplo-ferramenta',
    slug: 'exemplo-ferramenta',
    name: 'Exemplo · Ferramenta',
    shortDescription:
      'Cadastro de exemplo para uma ferramenta de produtividade. Mostra como funcionam a busca e os filtros.',
    description:
      'Este é um cadastro de exemplo, criado apenas para demonstrar a estrutura de dados do Hub Profissional.\n\nSubstitua estas informações pelas de uma ferramenta real ou remova este item.',
    category: 'ferramentas',
    status: 'planejado',
    year: 2026,
    featured: true,
    coverImage: 'projects/exemplo-ferramenta/cover.svg',
    gallery: [
      { src: 'projects/exemplo-ferramenta/gallery-1.svg', alt: 'Imagem provisória de uma interface de ferramenta web', caption: 'Imagem provisória' },
    ],
    technologies: { languages: ['Exemplo: JavaScript'], tools: ['Exemplo: Node.js'] },
    features: ['Recurso de exemplo 1', 'Recurso de exemplo 2'],
    placeholder: true,
  },
  {
    id: 'exemplo-automacao',
    slug: 'exemplo-automacao',
    name: 'Exemplo · Automação',
    shortDescription:
      'Cadastro de exemplo para um projeto de automação. Projetos sem destaque aparecem só no catálogo e na sidebar.',
    description:
      'Este é um cadastro de exemplo. Ele não está marcado como destaque, por isso aparece apenas no catálogo, na sidebar e em sua própria página.\n\nSubstitua pelas informações de um projeto real ou remova este item.',
    category: 'automacao',
    status: 'planejado',
    year: 2026,
    featured: false,
    coverImage: 'projects/exemplo-automacao/cover.svg',
    technologies: { languages: ['Exemplo: Python'] },
    placeholder: true,
  },
];
