/**
 * Construit l'URL d'un fichier du dossier `public/`
 * en tenant compte du `base` de Vite (utile pour GitHub Pages).
 */
export function asset(chemin: string): string {
  return `${import.meta.env.BASE_URL}${chemin.replace(/^\//, '')}`
}
