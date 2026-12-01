import { Bot, ChartColumn, Clapperboard, Globe, Image as ImageIcon, Palette, Radio, Smartphone, Wrench } from 'lucide-react';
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

/**
 * Categorias disponíveis. Para criar uma nova, adicione uma entrada aqui.
 * Filtros e menu mostram apenas as categorias que já têm projetos cadastrados.
 */
export const categories = {
  web: { label: 'Aplicações web', description: 'Sites, sistemas e aplicações para navegador.', icon: Globe },
  mobile: { label: 'Apps mobile', description: 'Aplicativos para celular e tablet.', icon: Smartphone },
  design: { label: 'Design', description: 'Identidade visual, interfaces e peças gráficas.', icon: Palette },
  video: { label: 'Edição de vídeo', description: 'Vídeos, cortes, motion e conteúdo audiovisual.', icon: Clapperboard },
  imagem: { label: 'Edição de imagem', description: 'Tratamento, montagem e manipulação de imagens.', icon: ImageIcon },
  transmissao: { label: 'Transmissões ao vivo', description: 'Plugins e ferramentas para OBS Studio e lives.', icon: Radio },
  dados: { label: 'Dados e BI', description: 'Dashboards, relatórios e modelagem de dados.', icon: ChartColumn },
  automacao: { label: 'Automação', description: 'Scripts, bots e integrações.', icon: Bot },
  ferramentas: { label: 'Ferramentas', description: 'Utilitários e ferramentas de produtividade.', icon: Wrench },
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
    id: 'golyrics',
    slug: 'golyrics',
    name: 'GoLyrics',
    shortDescription: 'Letras de música do Holyrics estilizadas e animadas para transmissões ao vivo no OBS Studio.',
    description:
      'O GoLyrics é uma solução de overlay para transmissões ao vivo e apresentações no OBS Studio. Ele recebe as letras exibidas no Holyrics em tempo real e as renderiza na tela com animações, estilos tipográficos personalizados e suporte a marcações especiais de formatação — tudo controlado por um painel intuitivo.\n\nPara usar, adicione no OBS o painel de controle (Painéis > Painéis personalizados com URL), crie uma fonte do tipo Navegador com o overlay e cole o link gerado pelo plugin do Holyrics.\n\nTambém dá para usar sem baixar nada: basta colar no OBS os links https://0victor73.github.io/Golyrics/control.html (painel) e https://0victor73.github.io/Golyrics/overlay.html (overlay).',
    category: 'transmissao',
    featured: true,
    coverImage: 'projects/golyrics/cover.webp',
    gallery: [
      {
        src: 'projects/golyrics/galeria-1.webp',
        alt: 'OBS Studio com o painel do GoLyrics à esquerda e o overlay de letras aplicado sobre a transmissão',
        caption: 'GoLyrics em uso no OBS Studio',
      },
      {
        src: 'projects/golyrics/galeria-2.webp',
        alt: 'Painel do GoLyrics com o endereço do Holyrics, temas salvos e margem de segurança',
        caption: 'Painel de controle',
      },
      {
        src: 'projects/golyrics/galeria-3.webp',
        alt: 'Módulo de estilização especial, com cor, fonte e formatação para palavras marcadas',
        caption: 'Estilização especial',
      },
      {
        src: 'projects/golyrics/galeria-4.webp',
        alt: 'Configuração das animações de entrada e saída e área de preview das letras',
        caption: 'Animações e preview',
      },
      {
        src: 'projects/golyrics/galeria-5.webp',
        alt: 'Propriedades da fonte de navegador do OBS apontando para o overlay do GoLyrics',
        caption: 'Fonte de navegador no OBS',
      },
      {
        src: 'projects/golyrics/galeria-6.webp',
        alt: 'Menu Painéis do OBS com a opção de painéis personalizados com URL',
        caption: 'Adicionando o painel no OBS',
      },
    ],
    technologies: {
      languages: ['HTML', 'CSS', 'JavaScript'],
      tools: ['OBS Studio', 'Holyrics'],
    },
    features: [
      'Recebe as letras exibidas no Holyrics em tempo real',
      'Animações de entrada e saída',
      'Estilos tipográficos personalizados',
      'Marcações especiais de formatação para destacar palavras',
      'Temas salvos para carregar as configurações favoritas',
    ],
    differentiators: ['Fácil de usar', 'Intuitivo', 'Personalizável'],
    characteristics: ['Pode ser usado sem baixar nada, direto pelos links no OBS Studio'],
    demoUrl: 'https://0victor73.github.io/Golyrics/control.html',
    githubUrl: 'https://github.com/0victor73/Golyrics',
  },
  {
    id: 'netbrain',
    slug: 'netbrain',
    name: 'NetBrain',
    shortDescription: 'Sistema de organização de ideias e notas na nuvem.',
    description: 'O NetBrain é um sistema para organizar ideias e notas na nuvem.',
    category: 'web',
    featured: true,
    coverImage: 'projects/netbrain/cover.webp',
    gallery: [
      {
        src: 'projects/netbrain/galeria-1.webp',
        alt: 'Notebook exibindo a tela “Minhas Notas” do NetBrain',
        caption: 'Interface do NetBrain',
        fit: 'cover',
        position: 'center 60%',
      },
    ],
    technologies: {
      languages: ['TypeScript'],
      frameworks: ['React'],
      libraries: ['Tailwind CSS'],
    },
    githubUrl: 'https://github.com/0victor73/NetBrain',
  },
  {
    id: 'paneldirector',
    slug: 'paneldirector',
    name: 'PanelDirector',
    shortDescription: 'Gradientes animados para transmissões ao vivo e painéis de LED, controlados pelo OBS Studio.',
    description:
      'O PanelDirector gera gradientes animados para transmissões ao vivo e painéis de LED. O controle fica em um painel dentro do OBS Studio, onde é possível ajustar as cores do gradiente.',
    category: 'transmissao',
    featured: true,
    coverImage: 'projects/paneldirector/cover.webp',
    gallery: [
      {
        src: 'projects/paneldirector/galeria-1.webp',
        alt: 'OBS Studio com o painel do PanelDirector e um gradiente animado na tela',
        caption: 'PanelDirector no OBS Studio',
      },
      {
        src: 'projects/paneldirector/galeria-2.webp',
        alt: 'Gradiente animado em tons de azul gerado pelo PanelDirector',
        caption: 'Gradiente animado',
      },
    ],
    technologies: {
      libraries: ['NEAT Gradients'],
      tools: ['OBS Studio'],
    },
    githubUrl: 'https://github.com/0victor73/PanelDirector',
  },
  {
    id: 'dashboards-institucionais',
    slug: 'dashboards-institucionais',
    name: 'Dashboards Institucionais',
    shortDescription: 'Relatórios financeiros e de RH com KPIs estratégicos, sobre uma modelagem de dados com relacionamentos avançados.',
    description:
      'Modelagem de dados com relacionamentos avançados e criação de relatórios financeiros e de RH com KPIs estratégicos.',
    category: 'dados',
    featured: false,
    coverImage: 'projects/dashboards-institucionais/cover.webp',
    technologies: {
      languages: ['DAX', 'SQL'],
      tools: ['Power BI'],
    },
  },
  {
    id: 'automacao-extracao-dados',
    slug: 'automacao-extracao-dados',
    name: 'Automação de Extração de Dados',
    shortDescription: 'Fluxos automatizados para baixar e processar relatórios JSON, eliminando tarefas manuais repetitivas.',
    description:
      'Trabalho com automação usando o n8n, criando fluxos que conectam ferramentas e executam tarefas sem intervenção manual.\n\nUm exemplo são fluxos que baixam e processam relatórios JSON, eliminando tarefas manuais repetitivas.\n\nNão tenho projetos de automação que possam ser divulgados publicamente, por isso a imagem desta página é apenas ilustrativa.',
    category: 'automacao',
    featured: false,
    coverImage: 'projects/automacao-extracao-dados/cover.webp',
    technologies: {
      tools: ['n8n', 'JSON'],
    },
  },
  {
    id: 'hub-profissional',
    slug: 'hub-profissional',
    name: 'Hub Profissional',
    shortDescription:
      'Meu portfólio pessoal: uma vitrine interativa que reúne meus projetos, com uma página para cada trabalho.',
    description:
      'O Hub Profissional é o meu portfólio — o site que você está navegando agora. Ele reúne meus aplicativos, plugins, dashboards e automações em um único lugar, com uma identidade visual própria que combina Soft UI e Glassmorphism.\n\nA ideia é que a visita seja uma exploração: o conteúdo vai sendo revelado conforme a página rola, cada projeto tem sua própria página e, ao final, outros trabalhos são sugeridos.',
    category: 'web',
    status: 'em-desenvolvimento',
    year: 2026,
    featured: false,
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
    goal: 'Oferecer uma vitrine única e agradável de explorar, em que cada projeto tenha uma página com contexto, imagens, recursos e links.',
    audience: 'Recrutadores, clientes, colegas de profissão e qualquer pessoa interessada nos meus trabalhos.',
    technologies: {
      languages: ['TypeScript', 'CSS', 'HTML'],
      frameworks: ['React', 'Vite'],
      libraries: ['React Router', 'Motion', 'Lucide React'],
      tools: ['GitHub Actions', 'GitHub Pages'],
    },
    features: [
      'Catálogo de projetos com busca e filtros por categoria',
      'Menu lateral com todos os projetos agrupados por categoria',
      'Página individual para cada projeto',
      'Galeria de imagens com visualização ampliada',
      'Sugestões de outros projetos ao final de cada página',
    ],
    differentiators: [
      'Navegação pensada para explorar, com poucos botões',
      'Identidade visual própria em Soft UI e Glassmorphism',
    ],
    characteristics: [
      'Site 100% estático, publicado no GitHub Pages',
      'Responsivo, navegável por teclado e compatível com movimento reduzido',
    ],
  },
];
