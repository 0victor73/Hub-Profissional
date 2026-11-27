import type { LucideIcon } from 'lucide-react';

/** Situação atual do projeto. Os rótulos ficam em `projectStatuses` (src/data/projects.ts). */
export type ProjectStatus = 'concluido' | 'em-desenvolvimento' | 'em-pausa' | 'planejado';

/** Definição de uma categoria (cadastrada em `categories`, src/data/projects.ts). */
export interface CategoryDefinition {
  label: string;
  description?: string;
  icon: LucideIcon;
}

/** Imagem da galeria. `src` aceita caminho em /public, URL externa ou import. */
export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  /**
   * Como a miniatura preenche o quadro da galeria.
   * - 'contain' (padrão): mostra a imagem inteira — ideal para prints de tela.
   * - 'cover': corta as bordas para preencher — ideal para fotos e mockups.
   */
  fit?: 'contain' | 'cover';
  /** Com `fit: 'cover'`, qual parte da imagem fica visível (CSS object-position), ex.: 'center 85%'. */
  position?: string;
}

/** Tecnologias agrupadas. Todos os grupos são opcionais. */
export interface ProjectTechnologies {
  languages?: string[];
  frameworks?: string[];
  libraries?: string[];
  tools?: string[];
}

export interface Project<TCategory extends string = string> {
  /** Identificador único (pode ser igual ao slug). */
  id: string;
  /** Parte da URL: /#/projetos/<slug>. Use apenas letras minúsculas, números e hífens. */
  slug: string;
  name: string;
  /** Uma ou duas frases — usada nos cards, na sidebar e na busca. */
  shortDescription: string;
  /** Texto completo. Separe parágrafos com uma linha em branco (\n\n). */
  description: string;
  category: TCategory;
  /** Situação atual. Se ausente, o selo de status não é exibido. */
  status?: ProjectStatus;
  /** Ano do projeto. Se ausente, não é exibido. */
  year?: number;
  /** Exibe o projeto na seção "Projetos em destaque" da Home. */
  featured: boolean;

  /** Imagem do card. Se ausente, usa `coverImage`. */
  thumbnail?: string;
  /** Imagem principal da página do projeto. */
  coverImage?: string;
  /** Logo opcional exibido na identificação do projeto. */
  logo?: string;
  gallery?: ProjectImage[];

  /** Qual problema o projeto busca resolver. */
  problem?: string;
  /** Objetivo da aplicação. */
  goal?: string;
  /** Público-alvo. */
  audience?: string;

  technologies: ProjectTechnologies;
  /** Principais recursos. */
  features?: string[];
  /** Diferenciais. */
  differentiators?: string[];
  /** Características importantes (desempenho, acessibilidade, etc.). */
  characteristics?: string[];

  demoUrl?: string;
  githubUrl?: string;
  documentationUrl?: string;

  /**
   * Marca o cadastro como conteúdo provisório/exemplo.
   * Exibe um selo "Exemplo" para não ser confundido com um projeto real.
   */
  placeholder?: boolean;
}
