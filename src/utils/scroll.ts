function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Rola suavemente até a seção com o `id` informado (respeitando movimento reduzido). */
export function scrollToSection(id: string): boolean {
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  return true;
}

/** Volta ao topo da página (respeitando a preferência por menos movimento). */
export function scrollToTop(smooth = true): void {
  window.scrollTo({ top: 0, behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'instant' });
}

/** Estado de navegação usado para abrir a Home já rolada até uma seção (ex.: "Sobre"). */
export interface SectionState {
  section?: string;
}
