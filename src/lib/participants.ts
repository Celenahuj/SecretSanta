export const MIN_PARTICIPANTS = 3
export const LONGUEUR_MAX_PRENOM = 20

/** Nettoie un prénom saisi : supprime les espaces en trop. */
export function nettoyerPrenom(saisie: string): string {
  return saisie.trim().replace(/\s+/g, ' ')
}

/**
 * Vérifie qu'un prénom peut être ajouté à la liste.
 * Retourne un message d'erreur, ou `null` si le prénom est valide.
 */
export function validerPrenom(prenom: string, participants: readonly string[]): string | null {
  if (!prenom) {
    return 'Saisissez un prénom pour l’ajouter.'
  }

  if (prenom.length > LONGUEUR_MAX_PRENOM) {
    return `Le prénom ne doit pas dépasser ${LONGUEUR_MAX_PRENOM} caractères.`
  }

  // Comparaison insensible à la casse : « Lucas » = « lucas »
  const existeDeja = participants.some((p) => p.toLowerCase() === prenom.toLowerCase())
  if (existeDeja) {
    return `« ${prenom} » participe déjà.`
  }

  return null
}
