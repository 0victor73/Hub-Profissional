import { categories, projectStatuses, projects, type CategoryId } from '../data/projects';
import type { Project, ProjectTechnologies } from '../types/project';

/* Consultas sobre os dados de projetos. Os componentes usam apenas estas
   funções, nunca filtram `projects` diretamente — assim, qualquer projeto novo
   aparece em todos os lugares sem alteração de componentes. */

export type HubProject = Project<CategoryId>;

export const allProjects: readonly HubProject[] = projects;

if (import.meta.env.DEV) {
  const seen = new Set<string>();
  for (const project of projects) {
    if (seen.has(project.slug)) {
      console.warn(`[projects] slug duplicado: "${project.slug}". Cada projeto precisa de um slug único.`);
    }
    seen.add(project.slug);
    if (!(project.category in categories)) {
      console.warn(`[projects] categoria desconhecida em "${project.slug}": ${project.category}`);
    }
  }
}

export function getProjectPath(project: Pick<HubProject, 'slug'>): string {
  return `/projetos/${project.slug}`;
}

export function getProjectBySlug(slug: string | undefined): HubProject | undefined {
  return slug ? projects.find((project) => project.slug === slug) : undefined;
}

export function getFeaturedProjects(limit = 3): HubProject[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}

/**
 * Projetos sugeridos ao final de uma página de projeto: começa pelos próximos
 * na ordem do cadastro (voltando ao início) e prioriza a mesma categoria.
 */
export function getSuggestedProjects(slug: string, limit = 3): HubProject[] {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return [];
  const current = projects[index];
  const others = [...projects.slice(index + 1), ...projects.slice(0, index)];
  const sameCategory = others.filter((project) => project.category === current.category);
  const rest = others.filter((project) => project.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getCategory(id: CategoryId) {
  return categories[id];
}

export function getStatusLabel(project: HubProject): string | undefined {
  return project.status ? projectStatuses[project.status] : undefined;
}

/** Categorias que possuem pelo menos um projeto, na ordem do cadastro de categorias. */
export function getCategoriesInUse(): { id: CategoryId; label: string; count: number }[] {
  return (Object.keys(categories) as CategoryId[])
    .map((id) => ({
      id,
      label: categories[id].label,
      count: projects.filter((project) => project.category === id).length,
    }))
    .filter((category) => category.count > 0);
}

/** Projetos agrupados por categoria (usado pela sidebar). */
export function getProjectsByCategory(): { id: CategoryId; label: string; projects: HubProject[] }[] {
  return getCategoriesInUse().map(({ id, label }) => ({
    id,
    label,
    projects: projects.filter((project) => project.category === id),
  }));
}

export const technologyGroups: { key: keyof ProjectTechnologies; label: string }[] = [
  { key: 'languages', label: 'Linguagens' },
  { key: 'frameworks', label: 'Frameworks' },
  { key: 'libraries', label: 'Bibliotecas' },
  { key: 'tools', label: 'Ferramentas' },
];

export function flattenTechnologies(technologies: ProjectTechnologies): string[] {
  return technologyGroups.flatMap(({ key }) => technologies[key] ?? []);
}

export function isCategoryId(value: string | null): value is CategoryId {
  return value !== null && value in categories;
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/** Busca por nome, descrições, categoria e tecnologias (sem diferenciar acentos). */
export function filterProjects(query: string, category: CategoryId | null): HubProject[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);

  return projects.filter((project) => {
    if (category && project.category !== category) return false;
    if (terms.length === 0) return true;

    const haystack = normalize(
      [
        project.name,
        project.shortDescription,
        project.description,
        categories[project.category].label,
        getStatusLabel(project) ?? '',
        project.year ? String(project.year) : '',
        ...flattenTechnologies(project.technologies),
      ].join(' '),
    );
    return terms.every((term) => haystack.includes(term));
  });
}
