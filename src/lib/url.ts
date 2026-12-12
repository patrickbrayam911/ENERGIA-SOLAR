/** Junta um base path e um caminho interno, sem barras duplicadas. */
export function joinBase(base: string, path = ''): string {
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}

/**
 * Monta um link interno respeitando o `base` do GitHub Pages.
 * url('#simulador') → '/ENERGIA-SOLAR/#simulador'
 */
export function url(path = ''): string {
  return joinBase(import.meta.env.BASE_URL, path);
}
