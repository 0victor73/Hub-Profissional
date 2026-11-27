const ABSOLUTE = /^(?:[a-z]+:)?\/\/|^(?:data|blob):|^\.{0,2}\//i;

/**
 * Resolve o caminho de uma imagem cadastrada nos dados.
 *
 * - 'projects/app/capa.png' → arquivo em /public, respeitando o `base` do Vite
 *   (funciona em qualquer subcaminho do GitHub Pages);
 * - URLs completas, data:, blob:, './' e '/' são mantidos como estão
 *   (imports de imagem do Vite já retornam o caminho final).
 */
export function resolveAsset(path: string): string;
export function resolveAsset(path: string | undefined): string | undefined;
export function resolveAsset(path: string | undefined): string | undefined {
  if (!path) return undefined;
  if (ABSOLUTE.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path}`;
}
